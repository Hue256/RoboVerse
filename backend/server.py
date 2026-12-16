import asyncio
import hmac
import hashlib
import logging
import os
import smtplib
from contextlib import suppress
from datetime import datetime, timezone
from email.mime.application import MIMEApplication
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from pathlib import Path
from typing import Annotated, List, Literal, Optional

import httpx
import razorpay
from bson import ObjectId
from dotenv import load_dotenv
from fastapi import APIRouter, FastAPI, HTTPException
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, BeforeValidator, ConfigDict, Field, field_validator
from pymongo import ASCENDING, DESCENDING, IndexModel, ReturnDocument
from starlette.middleware.cors import CORSMiddleware

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

client = AsyncIOMotorClient(os.environ["MONGO_URL"])
db = client[os.environ["DB_NAME"]]
logger = logging.getLogger(__name__)

RAZORPAY_KEY_ID = os.environ.get("RAZORPAY_KEY_ID", "").strip()
RAZORPAY_KEY_SECRET = os.environ.get("RAZORPAY_KEY_SECRET", "").strip()
rzp_client = (
    razorpay.Client(auth=(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET))
    if RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET
    else None
)

INDEXES: dict[str, list[IndexModel]] = {
    "registrations": [
        IndexModel([("registration_id", ASCENDING)], name="registration_id", unique=True, sparse=True),
        IndexModel([("razorpay_payment_id", ASCENDING)], name="razorpay_payment_id", unique=True, sparse=True),
        IndexModel([("razorpay_order_id", ASCENDING)], name="razorpay_order_id", unique=True, sparse=True),
        IndexModel([("created_at", DESCENDING)], name="created_at_desc"),
    ],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logger.error("ensure_indexes(%s.%s): %s", collection, model.document["name"], exc)


app = FastAPI()
api_router = APIRouter(prefix="/api")

PyObjectId = Annotated[str, BeforeValidator(lambda v: str(v) if isinstance(v, ObjectId) else v)]


class BaseDocument(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="ignore")
    id: Optional[PyObjectId] = Field(default=None, alias="_id")

    def to_mongo(self) -> dict:
        data = self.model_dump(by_alias=True, exclude={"id"})
        data.pop("_id", None)
        return data


CATEGORIES = {
    "autonomous": {"name": "Autonomous Robotics", "fee": 800},
    "robo_football": {"name": "Robo Football", "fee": 800},
}
PHONE = r"^[6-9]\d{9}$"
EMAIL = r"^[^\s@]+@[^\s@]+\.[^\s@]{2,}$"


class Member(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    contact: str = Field(min_length=3, max_length=40)


class RegistrationIn(BaseModel):
    category: Literal["autonomous", "robo_football"]
    team_name: str = Field(min_length=2, max_length=60)
    accommodation: Literal["yes", "no"]
    college: str = Field(min_length=2, max_length=120)
    city: str = Field(min_length=2, max_length=60)
    state: str = Field(min_length=2, max_length=60)
    lead_name: str = Field(min_length=2, max_length=80)
    lead_email: str = Field(pattern=EMAIL, max_length=120)
    lead_phone: str = Field(pattern=PHONE)
    lead_alt_phone: str = Field(pattern=PHONE)
    members: List[Member] = Field(min_length=2, max_length=3)
    consent: bool

    @field_validator("consent")
    @classmethod
    def must_consent(cls, v):
        if not v:
            raise ValueError("Declaration and rulebook consent is required")
        return v


class VerifyPaymentIn(RegistrationIn):
    razorpay_order_id: str = Field(min_length=6, max_length=80)
    razorpay_payment_id: str = Field(min_length=6, max_length=80)
    razorpay_signature: str = Field(min_length=10, max_length=200)
    frontend_origin: Optional[str] = None


class Registration(BaseDocument, RegistrationIn):
    registration_id: str
    category_name: str
    fee: int
    razorpay_order_id: str
    razorpay_payment_id: str
    payment_status: str = "captured"
    created_at: str
    email_status: str = "pending"
    sheet_status: str = "pending"


class RegistrationOut(BaseModel):
    registration_id: str
    category_name: str
    fee: int
    razorpay_payment_id: str
    created_at: str
    email_status: str
    sheet_status: str


async def next_registration_id() -> str:
    """Atomically increments sequence in MongoDB so IDs start at A27-0001."""
    doc = await db.counters.find_one_and_update(
        {"_id": "mission_aira_a27_reg"},
        {"$inc": {"seq": 1}},
        upsert=True,
        return_document=ReturnDocument.AFTER,
    )
    seq = int(doc["seq"])
    return f"A27-{seq:04d}"


def _build_team_pass_pdf(reg: Registration, verify_url: str) -> bytes:
    roster = ", ".join([reg.lead_name] + [m.name for m in reg.members])
    accom = "Yes (Rs.250/day incl. meals)" if reg.accommodation == "yes" else "No"
    lines = [
        "MISSION AIRA A27 - OFFICIAL TEAM PASS",
        "Department of AI, Aditya Degree College, Kakinada",
        "Event Date: January 23, 2027 (Check-in 07:30 AM - 10:00 AM)",
        f"Team ID: {reg.registration_id}",
        f"Team Name: {reg.team_name}",
        f"Arena: {reg.category_name}",
        f"College: {reg.college} ({reg.city}, {reg.state})",
        f"Lead: {reg.lead_name} | {reg.lead_phone} | {reg.lead_email}",
        f"Roster: {roster}",
        f"Accommodation: {accom}",
        f"Fee Paid: Rs.{reg.fee} | Payment ID: {reg.razorpay_payment_id}",
        f"Verify: {verify_url}",
    ]
    esc = [s.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)") for s in lines]
    stream = ("BT /F1 11 Tf 50 750 Td 15 TL " + " ".join([f"({x}) Tj T*" for x in esc]) + " ET").encode("latin-1", "replace")
    objs = [
        b"1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n",
        b"2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n",
        b"3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj\n",
        b"4 0 obj << /Length " + str(len(stream)).encode() + b" >> stream\n" + stream + b"\nendstream endobj\n",
        b"5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n",
    ]
    buf = bytearray(b"%PDF-1.4\n")
    offs = []
    for o in objs:
        offs.append(len(buf))
        buf.extend(o)
    xp = len(buf)
    buf.extend(f"xref\n0 {len(objs)+1}\n0000000000 65535 f \n".encode())
    for off in offs:
        buf.extend(f"{off:010d} 00000 n \n".encode())
    buf.extend(f"trailer << /Size {len(objs)+1} /Root 1 0 R >>\nstartxref\n{xp}\n%%EOF\n".encode())
    return bytes(buf)


def _attach_pdf(msg: MIMEMultipart, filename: str, content: bytes) -> None:
    part = MIMEApplication(content, _subtype="pdf")
    part.add_header("Content-Disposition", "attachment", filename=filename)
    msg.attach(part)


def _send_email_sync(reg: Registration, verify_url: str) -> str:
    host = os.environ.get("SMTP_HOST", "smtp.gmail.com").strip()
    port = int(os.environ.get("SMTP_PORT", "587"))
    user = os.environ.get("SMTP_USER", "").strip()
    password = os.environ.get("SMTP_PASSWORD", "").strip()
    sender_name = os.environ.get("SENDER_NAME", "Mission AIRA A27").strip()

    if not user or not password:
        logger.warning("SMTP credentials not configured; skipping confirmation email.")
        return "not_configured"

    roster = ", ".join([reg.lead_name] + [m.name for m in reg.members])
    accom = "Yes (₹250/day incl. breakfast, lunch & dinner)" if reg.accommodation == "yes" else "No"

    html_body = f"""
    <div style="font-family: Arial, sans-serif; background:#05070D; color:#F4F4F5; padding:28px; border-radius:14px; max-width:600px; margin:auto; border:1px solid #38BDF8;">
      <p style="color:#38BDF8; font-size:12px; letter-spacing:2px; text-transform:uppercase; margin:0;">MISSION AIRA A27 · ADITYA DEGREE COLLEGE, KAKINADA</p>
      <h1 style="margin:10px 0 6px; font-size:24px; color:#FFFFFF;">Registration Confirmed!</h1>
      <p style="color:#A1A1AA; font-size:14px; margin:0 0 20px;">Hi {reg.lead_name}, your payment via Razorpay has been verified and your squad is officially registered.</p>

      <div style="background:#0B1120; border:1px solid #1E293B; border-radius:10px; padding:18px; margin-bottom:20px;">
        <p style="margin:0; font-size:11px; color:#94A3B8; text-transform:uppercase; letter-spacing:1.5px;">Official Team ID</p>
        <p style="margin:4px 0 14px; font-size:28px; font-weight:bold; color:#38BDF8;">{reg.registration_id}</p>

        <table style="width:100%; font-size:13px; color:#E4E4E7; border-collapse:collapse;">
          <tr><td style="padding:5px 0; color:#94A3B8;">Team Name:</td><td style="padding:5px 0; font-weight:bold;">{reg.team_name}</td></tr>
          <tr><td style="padding:5px 0; color:#94A3B8;">Arena:</td><td style="padding:5px 0;">{reg.category_name}</td></tr>
          <tr><td style="padding:5px 0; color:#94A3B8;">Amount Paid:</td><td style="padding:5px 0;">₹{reg.fee} (Payment ID: {reg.razorpay_payment_id})</td></tr>
          <tr><td style="padding:5px 0; color:#94A3B8;">Squad Roster:</td><td style="padding:5px 0;">{roster}</td></tr>
          <tr><td style="padding:5px 0; color:#94A3B8;">Accommodation:</td><td style="padding:5px 0;">{accom}</td></tr>
          <tr><td style="padding:5px 0; color:#94A3B8;">Event Date & Venue:</td><td style="padding:5px 0;">January 23, 2027 · Aditya Degree College, Kakinada</td></tr>
        </table>
      </div>

      <p style="margin:0 0 18px;">
        <a href="{verify_url}" style="display:inline-block; background:#38BDF8; color:#030712; text-decoration:none; font-weight:bold; padding:12px 20px; border-radius:999px; font-size:13px;">
          View & Verify Digital Team Pass
        </a>
      </p>
      <p style="font-size:12px; color:#71717A; margin:0;">Please present your Digital Team Pass (or QR code) along with valid college ID cards for all members at check-in.</p>
    </div>
    """

    msg = MIMEMultipart("mixed")
    msg["Subject"] = f"[{reg.registration_id}] Registration Confirmed — Mission AIRA A27 ({reg.team_name})"
    msg["From"] = f"{sender_name} <{user}>"
    msg["To"] = reg.lead_email
    msg.attach(MIMEText(html_body, "html"))

    try:
        with smtplib.SMTP(host, port, timeout=20) as server:
            server.starttls()
            server.login(user, password)
            server.sendmail(user, [reg.lead_email], msg.as_string())
        return "sent"
    except Exception as exc:
        logger.error("Confirmation email failed for %s: %s", reg.registration_id, exc)
        return "failed"


async def send_confirmation_email(reg: Registration, verify_url: str) -> str:
    return await asyncio.to_thread(_send_email_sync, reg, verify_url)


async def push_to_sheet(reg: Registration) -> str:
    url = os.environ.get("GOOGLE_APPS_SCRIPT_URL", "").strip()
    if not url:
        return "not_configured"
    payload = reg.model_dump(exclude={"id"})
    payload["members_text"] = "; ".join(f"{m['name']} ({m['contact']})" for m in payload["members"])
    try:
        async with httpx.AsyncClient(timeout=25, follow_redirects=True) as http:
            res = await http.post(url, json=payload)
        return "sent" if res.status_code < 400 else "failed"
    except httpx.HTTPError as exc:
        logger.error("Apps Script push failed: %s", exc)
        return "failed"


@api_router.get("/")
async def root():
    return {"message": "MISSION AIRA A27 API"}


@api_router.post("/payments/create-order")
async def create_razorpay_order(data: RegistrationIn):
    if not rzp_client:
        raise HTTPException(500, "Razorpay keys are not configured on the server.")

    cat = CATEGORIES[data.category]
    total_members = 1 + len(data.members)
    total_fee = cat["fee"] * total_members

    order = rzp_client.order.create(
        {
            "amount": total_fee * 100,  # Razorpay expects amount in paise
            "currency": "INR",
            "payment_capture": 1,
            "notes": {
                "event": "Mission AIRA A27",
                "team_name": data.team_name,
                "category": cat["name"],
                "lead_name": data.lead_name,
                "lead_email": data.lead_email,
                "lead_phone": data.lead_phone,
                "members_count": str(total_members),
            },
        }
    )

    return {
        "order_id": order["id"],
        "amount": order["amount"],
        "currency": order["currency"],
        "key_id": RAZORPAY_KEY_ID,
        "total_fee": total_fee,
    }


@api_router.post("/payments/verify", response_model=RegistrationOut)
async def verify_payment_and_register(data: VerifyPaymentIn):
    if not RAZORPAY_KEY_SECRET:
        raise HTTPException(500, "Razorpay secret is not configured on the server.")

    # Idempotency check if retry occurs for the same payment
    existing = await db.registrations.find_one({"razorpay_payment_id": data.razorpay_payment_id})
    if existing:
        return RegistrationOut(**existing)

    # Cryptographic HMAC-SHA256 signature verification
    body = f"{data.razorpay_order_id}|{data.razorpay_payment_id}".encode("utf-8")
    expected_sig = hmac.new(RAZORPAY_KEY_SECRET.encode("utf-8"), body, hashlib.sha256).hexdigest()
    if not hmac.compare_digest(expected_sig, data.razorpay_signature):
        raise HTTPException(400, "Payment signature verification failed. Registration rejected.")

    cat = CATEGORIES[data.category]
    total_members = 1 + len(data.members)
    reg_id = await next_registration_id()

    reg = Registration(
        **data.model_dump(exclude={"razorpay_order_id", "razorpay_payment_id", "razorpay_signature", "frontend_origin"}),
        registration_id=reg_id,
        category_name=cat["name"],
        fee=cat["fee"] * total_members,
        razorpay_order_id=data.razorpay_order_id,
        razorpay_payment_id=data.razorpay_payment_id,
        created_at=datetime.now(timezone.utc).isoformat(),
    )

    await db.registrations.insert_one(reg.to_mongo())

    origin = (data.frontend_origin or os.environ.get("FRONTEND_URL", "http://localhost:3000")).rstrip("/")
    verify_url = f"{origin}/verify/{reg.registration_id}"

    reg.email_status, reg.sheet_status = await asyncio.gather(
        send_confirmation_email(reg, verify_url),
        push_to_sheet(reg),
    )

    await db.registrations.update_one(
        {"registration_id": reg.registration_id},
        {"$set": {"email_status": reg.email_status, "sheet_status": reg.sheet_status}},
    )

    return RegistrationOut(**reg.model_dump())


@api_router.get("/registrations/verify/{reg_id}")
async def verify_registration_pass(reg_id: str):
    doc = await db.registrations.find_one({"registration_id": reg_id.strip().upper()}, {"_id": 0})
    if not doc:
        raise HTTPException(404, "No verified registration found for this Team ID.")
    return {
        "verified": True,
        "registration_id": doc["registration_id"],
        "team_name": doc["team_name"],
        "category_name": doc["category_name"],
        "fee": doc["fee"],
        "college": doc["college"],
        "city": doc["city"],
        "state": doc["state"],
        "lead_name": doc["lead_name"],
        "lead_phone": doc["lead_phone"],
        "members": doc["members"],
        "accommodation": doc["accommodation"],
        "razorpay_payment_id": doc["razorpay_payment_id"],
        "payment_status": doc.get("payment_status", "captured"),
        "created_at": doc["created_at"],
    }


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")


@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()