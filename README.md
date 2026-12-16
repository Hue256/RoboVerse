# RoboVerse — Mission AIRA A27

Web experience and backend service for **Mission AIRA A27**, organized into dedicated `frontend/` and `backend/` directories.

## Repository Structure

```text
RoboVerse/
├── .gitignore
├── README.md
├── backend/
│   ├── server.py
│   ├── requirements.txt
│   └── assets/
│       ├── guidelines.pdf
│       ├── rulebook_1.pdf
│       └── rulebook_2.pdf
└── frontend/
    ├── index.html
    ├── experience.css
    ├── experience.js
    └── assets/
        ├── GEAR8.ttf
        ├── autonomous.png
        ├── favicon.svg
        ├── football.png
        ├── guidelines.pdf
        ├── rulebook_1.pdf
        └── rulebook_2.pdf
```

## Frontend

Built with static HTML, CSS, and JavaScript, featuring chapter navigation (`01 · Mission` through `06 · Contact`), responsive layouts across mobile, tall portrait, and desktop viewports, and quick access to guidelines and rulebook documents.

In `frontend/experience.js`, the backend base URL is configured via:

```js
const BACKEND_URL = "[http://127.0.0.1:8000](http://127.0.0.1:8000)";
```

### Local Frontend Preview

Serve the `frontend/` directory over HTTP:

```bash
python -m http.server 3000 --directory frontend
```

Open `http://localhost:3000`.

## Backend

A Python FastAPI service (`backend/server.py`) running on port `8000`.

### Local Backend Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn server:app --reload --host 127.0.0.1 --port 8000
```

## Deployment (Vercel)

1. In the Vercel project settings, set **Root Directory** to `frontend`.
2. Keep **Framework Preset** as **Other** (static files) and redeploy `main`.
3. When hosting `backend/` publicly, update `BACKEND_URL` in `frontend/experience.js` and configure backend CORS to allow your Vercel domain.
