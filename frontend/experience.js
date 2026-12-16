let REGISTRATION_OPEN = (() => {
  try {
    const q = new URLSearchParams(location.search).get('reg');
    if (q === 'open' || q === '1' || q === 'true') return true;
    if (q === 'freeze' || q === 'closed' || q === '0' || q === 'false') return false;
    const saved = localStorage.getItem('mission_aira_reg_open');
    if (saved === 'true') return true;
    if (saved === 'false') return false;
  } catch (_) {}
  return false;
})();
const BACKEND_URL = "http://127.0.0.1:8000";
/* ASTRAL Spatial Engine + MISSION AIRA A27 (Aditya RoboVerse 2K27) */

if (document.fonts) {
  document.fonts.load("700 64px 'Unbounded'").catch(() => {});
  document.fonts.load("700 64px 'Gear8'").catch(() => {});
  document.fonts.load("400 14px 'JetBrains Mono'").catch(() => {});
}

/* =========================================================
   MISSION AIRA A27 EVENT DATA & LIVE COUNTDOWN
   ========================================================= */
const EVENT_DATE = new Date('2027-01-23T07:30:00+05:30').getTime();

(() => {
  const countdownEl = document.getElementById('countdownReadout');
  if (!countdownEl) return;
  const pad = n => String(n).padStart(2, '0');
  function updateCountdown() {
    const diff = Math.max(0, EVENT_DATE - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff / 3600000) % 24);
    const m = Math.floor((diff / 60000) % 60);
    const s = Math.floor((diff / 1000) % 60);
    countdownEl.textContent = `${pad(d)}D · ${pad(h)}H · ${pad(m)}M · ${pad(s)}S`;
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);
})();

const CATEGORIES = [
  {
    id: 'autonomous',
    no: '01',
    title: 'Comet Chase',
    subtitle: 'Autonomous Robotics',
    name: 'Comet Chase',
    fee: 800,
    cta: 'Register for Comet Chase',
    image: './assets/autonomous.png',
    prizes: [
      { place: '1st Place · Winner', amount: '₹1,00,000' },
      { place: '2nd Place · Runner-Up', amount: '₹50,000' },
    ],
    specs: [
      ['Dimensions', '30×30×30 cm'],
      ['Max Weight', '3 kg'],
      ['Power', '12V DC max'],
      ['Run Time', '3 min'],
    ],
    rules: [
      'Zero human intervention once the run begins.',
      'Navigation by onboard sensors or vision only.',
      'Mandatory wireless emergency kill-switch.',
      'Penalties for leaving the arena boundary.',
      'Technical inspection before the match.',
    ],
  },
  {
    id: 'robo_football',
    no: '02',
    title: 'Galactic Goal',
    subtitle: 'Robo Football',
    name: 'Galactic Goal',
    fee: 800,
    cta: 'Register for Galactic Goal',
    image: './assets/football.png',
    tag: '2v2 · Knockout · Golden Goal',
    prizes: [
      { place: '1st Place · Winner', amount: '₹1,00,000' },
      { place: '2nd Place · Runner-Up', amount: '₹50,000' },
    ],
    specs: [
      ['Dimensions', '25×25×25 cm'],
      ['Max Weight', '2.5 kg'],
      ['Arena', '2v2'],
      ['Match', '2 halves × 3 min'],
    ],
    rules: [
      'Wireless manual or semi-autonomous control.',
      'No trapping the ball for more than 3 seconds.',
      'No destructive weapons or sharp edges.',
      '2 bots per team in a 2v2 knockout.',
      'Standard referee foul and golden-goal rules.',
    ],
  },
];

const FAQS = [
  {
    q: 'Who is eligible to participate in MISSION AIRA A27?',
    a: 'Any undergraduate or diploma student currently enrolled in a recognized college or university across India can participate. Inter-college teams are permitted as long as every member carries a valid college ID card on event day.',
  },
  {
    q: 'How many members can be on a single team?',
    a: 'Each squad can have up to 4 members (1 Team Lead + up to 3 teammates). You can register with 3 members (1 Lead + 2 Members), and a solo builder is welcome in Comet Chase (Autonomous Robotics).',
  },
  {
    q: 'Can the same team participate in both Comet Chase and Galactic Goal?',
    a: 'Yes, provided you submit a separate registration and entry fee for each category and ensure your match schedules do not overlap during arena inspection.',
  },
  {
    q: 'How and when are the ₹1,00,000 and ₹50,000 cash prizes awarded?',
    a: 'Each category has its own independent prize pool of ₹1,00,000 for 1st Place and ₹50,000 for 2nd Place (₹3,00,000 total). Official participation certificates are provided to all participants, and prizes, trophies, and winner certificates are awarded during the closing ceremony on January 23, 2027.',
  },
  {
    q: 'What should we bring to the venue on January 23, 2027?',
    a: 'Bring your assembled robot, spare batteries and chargers, repair tools, laptop/controllers, valid college ID cards for all registered members, and your official registration pass (soft copy or hard copy accepted) for check-in between 07:30 AM and 10:00 AM.',
  },
  {
    q: 'Will power outlets and practice arenas be available at Aditya Degree College, Kakinada?',
    a: 'Yes. Practice runs on the arena tracks/goals are open from 07:30 AM to 08:30 AM on a first-come, first-served basis before matches begin.',
  },
];

const CONTACT_DIRECTORY = [
  {
    group: 'Event Coordinators',
    entries: [
      { name: 'P. Dharma Teja', phone: '78422 49449' },
      { name: 'J.N.Vaishnavi Rao', phone: '9494562154' },
    ],
  },
  {
    group: 'Technical Support Team',
    entries: [
      { name: 'N. Girish', phone: '93907 00498' },
      { name: 'N. Prahathi', phone: '9493365577' },
    ],
  },
  {
    group: 'Event Coordinators (Faculty)',
    entries: [
      { name: 'K. Akhila', phone: '7013078147' },
      { name: 'G. Veera Sai', phone: '7794925663' },
    ],
  }
];

/* =========================================================
   ASTRAL 3D SPACE-FLIGHT ENGINE & PROCEDURAL TEXTURES
   ========================================================= */
(() => {
  'use strict';

  const canvas = document.getElementById('space');
  const ctx = canvas.getContext('2d', { alpha: false }) || canvas.getContext('2d');
  if (!ctx) return;

  const mobile = matchMedia('(max-width:720px)').matches ||
    (matchMedia('(pointer:coarse)').matches && !matchMedia('(any-pointer:fine)').matches);
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const TAU = Math.PI * 2;
  const STORY_TRAVEL_SCALE = 4;
  const openingStoryPhase = 110 * STORY_TRAVEL_SCALE;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const wrap = (n, d) => ((n % d) + d) % d;
  const smooth = (a, b, x) => {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };

  let seed = 714;
  function rnd() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function normal() {
    return Math.sqrt(-2 * Math.log(Math.max(rnd(), 1e-7))) * Math.cos(TAU * rnd());
  }
  function seeded(id, salt, fn) {
    const saved = seed;
    seed = (Math.imul(id | 0, 0x9e3779b1) ^ salt) >>> 0;
    try { return fn(); } finally { seed = saved; }
  }

  // Per-section procedural nebula pigment sprites (01..06)
  const sectionNebulaPalettes = [
    ['rgba(8,145,178,', 'rgba(29,78,216,'],     // 01: Deep Cyan & Sapphire Blue
    ['rgba(13,148,136,', 'rgba(6,182,212,'],    // 02: Teal & Emerald-Cyan
    ['rgba(124,58,237,', 'rgba(79,70,229,'],    // 03: Violet & Electric Indigo
    ['rgba(217,119,6,', 'rgba(245,158,11,'],    // 04: Warm Amber & Solar Gold
    ['rgba(190,18,60,', 'rgba(162,28,175,'],    // 05: Crimson & Rose-Violet
    ['rgba(56,189,248,', 'rgba(34,211,238,'],   // 06: Ice Blue & Electric Cyan
  ];
  const cloudsPerSection = 4;
  const sectionClouds = sectionNebulaPalettes.map((cols, secIdx) =>
    Array.from({ length: cloudsPerSection }, (_, varIdx) => {
      const c = document.createElement('canvas');
      c.width = c.height = 256;
      const x = c.getContext('2d');
      seeded(secIdx * 17 + varIdx + 11, 0x4b1d, () => {
        for (let i = 0; i < 6; i++) {
          const px = 64 + rnd() * 128;
          const py = 64 + rnd() * 128;
          const r = 55 + rnd() * 75;
          const g = x.createRadialGradient(px, py, 0, px, py, r);
          const col = cols[i % 2];
          g.addColorStop(0, col + '0.22)');
          g.addColorStop(0.45, col + '0.09)');
          g.addColorStop(1, col + '0)');
          x.fillStyle = g;
          x.fillRect(0, 0, 256, 256);
        }
      });
      return c;
    })
  );
  const nebulaWeights = [1, 0, 0, 0, 0, 0];

  // 6 distinct procedural planets (1 world per section 01-06)
  const planetColors = [
    { name: 'Terra Alpha', base: [42, 108, 175], mid: [72, 165, 224], high: [215, 232, 248], air: [88, 198, 255] },
    { name: 'Emerald Ion', base: [14, 98, 92], mid: [36, 172, 162], high: [165, 244, 238], air: [72, 226, 206] },
    { name: 'Indigo Expanse', base: [58, 34, 132], mid: [116, 76, 214], high: [198, 178, 255], air: [158, 124, 255] },
    { name: 'Auric Sphere', base: [148, 86, 24], mid: [216, 148, 52], high: [252, 224, 152], air: [248, 196, 102] },
    { name: 'Crimson Forge', base: [128, 24, 58], mid: [194, 56, 104], high: [244, 152, 198], air: [238, 108, 168] },
    { name: 'Cryo Cyan', base: [26, 84, 158], mid: [64, 168, 235], high: [204, 244, 255], air: [118, 224, 255] },
  ];

  function hash2(ix, iy, s) {
    const n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(s, 1442695041);
    const t = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((t ^ (t >>> 16)) >>> 0) / 4294967296;
  }
  function valNoise(x, y, s) {
    const ix = Math.floor(x), iy = Math.floor(y);
    const fx = x - ix, fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
    const a = hash2(ix, iy, s), b = hash2(ix + 1, iy, s);
    const c = hash2(ix, iy + 1, s), d = hash2(ix + 1, iy + 1, s);
    return (a * (1 - ux) + b * ux) * (1 - uy) + (c * (1 - ux) + d * ux) * uy;
  }
  function fbm(x, y, s) {
    return valNoise(x, y, s) * 0.55 + valNoise(x * 2.1, y * 2.1, s + 7) * 0.30 + valNoise(x * 4.4, y * 4.4, s + 19) * 0.15;
  }

  const planetMaps = planetColors.map((pc, idx) => {
    const w = 256, h = 128;
    const data = new Uint8ClampedArray(w * h * 4);
    const banded = idx === 1 || idx === 2 || idx === 5;
    for (let y = 0; y < h; y++) {
      const v = y / h;
      const lat = Math.sin(v * Math.PI);
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const ang = u * TAU;
        const nx = Math.cos(ang) * 2.2 * lat + 4;
        const nz = Math.sin(ang) * 2.2 * lat + 4;
        const ny = v * 4.4;
        let n = banded
          ? fbm(nx * 0.6, ny * 2.4, idx * 31 + 3) * 0.6 + Math.sin(v * 26 + valNoise(nx, ny, idx) * 3) * 0.18 + 0.22
          : fbm(nx + ny * 0.2, nz + ny * 0.8, idx * 31 + 5);
        n = clamp(n, 0, 1);
        const k = (y * w + x) * 4;
        for (let ch = 0; ch < 3; ch++) {
          const lo = pc.base[ch], md = pc.mid[ch], hi = pc.high[ch];
          data[k + ch] = n < 0.5 ? lo + (md - lo) * (n * 2) : md + (hi - md) * ((n - 0.5) * 2);
        }
        data[k + 3] = 255;
      }
    }
    return { data, w, h };
  });

  const atmosphereMap = (() => {
    const w = 256, h = 128;
    const data = new Uint8ClampedArray(w * h * 4);
    for (let y = 0; y < h; y++) {
      const v = y / h;
      const lat = Math.sin(v * Math.PI);
      for (let x = 0; x < w; x++) {
        const ang = (x / w) * TAU;
        const n = fbm(Math.cos(ang) * 2.6 * lat + 8, Math.sin(ang) * 2.6 * lat + v * 5, 991);
        const c = clamp((n - 0.42) * 2.4, 0, 1) * 255;
        const k = (y * w + x) * 4;
        data[k] = data[k + 1] = data[k + 2] = c;
        data[k + 3] = 255;
      }
    }
    return { data, w, h };
  })();

  const palette = ['#d9e8ff', '#8cbbff', '#8bd7e4', '#b5a1e9', '#e2a6cf', '#efc4a1', '#fff0d8'];
  let W, H, D, F, bgGradient, edgeGradient;

  function resize() {
    W = Math.max(1, canvas.clientWidth || innerWidth);
    H = Math.max(1, canvas.clientHeight || innerHeight);
    D = Math.min(devicePixelRatio || 1, mobile ? 0.9 : 1.65, Math.sqrt((mobile ? 400000 : 4000000) / (W * H)));
    F = mobile ? Math.min(H * 0.84, W * 1.33) : H * 0.91;
    canvas.width = Math.max(1, Math.round(W * D));
    canvas.height = Math.max(1, Math.round(H * D));
    ctx.setTransform(D, 0, 0, D, 0, 0);

    bgGradient = ctx.createLinearGradient(0, 0, W, H);
    bgGradient.addColorStop(0, '#070910');
    bgGradient.addColorStop(0.55, '#05060B');
    bgGradient.addColorStop(1, '#070910');

    edgeGradient = ctx.createRadialGradient(W * 0.5, H * 0.47, H * 0.12, W * 0.5, H * 0.47, Math.hypot(W, H) * 0.58);
    edgeGradient.addColorStop(0, '#02040a18');
    edgeGradient.addColorStop(0.55, '#02040a00');
    edgeGradient.addColorStop(1, '#02040a75');
  }
  resize();
  addEventListener('resize', resize);
  if (window.visualViewport) visualViewport.addEventListener('resize', resize);
  addEventListener('pageshow', resize);

  const depth = 2800, cellSize = 700, planetHorizon = 2800;
  const planetFadeDistance = 600;
  let stars = [], gas = [], objects = [];
  const cells = new Map(), planetCells = new Map();
  let lastCell = null, lastPlanetCell = null, lastPlanetCycle = null;

  function makeCell(id) {
    return seeded(id, 714, () => {
      const stars = [], gas = [], z0 = id * cellSize;
      function star(x, y, z, bright, col) {
        stars.push({ x, y, z, r: 0.35 + Math.pow(bright, 7) * 2.5, a: 0.28 + bright * 0.66, col, phase: rnd() * TAU, dx: 0, dy: 0 });
      }
      for (let i = 0; i < (mobile ? 700 : 4250); i++) {
        const z = z0 + rnd() * cellSize;
        star(normal() * 470 + 48 * Math.sin(z * 0.0017), normal() * 300, z, rnd(), Math.floor(rnd() * palette.length));
      }
      for (let i = 0; i < (mobile ? 270 : 1625); i++) {
        const z = z0 + rnd() * cellSize, side = rnd() < 0.5 ? -1 : 1;
        star(
          side * (220 + 65 * Math.sin(z * 0.0021 + side)) + Math.sin(z * 0.006) * 82 + normal() * 125,
          Math.sin(z * 0.004 + side) * 110 + normal() * 115,
          z, 0.20 + rnd() * 0.72, side > 0 ? 3 + Math.floor(rnd() * 3) : 1 + Math.floor(rnd() * 3)
        );
      }
      for (let i = 0; i < (mobile ? 120 : 550); i++) {
        const z = z0 + rnd() * cellSize;
        star(normal() * 155, normal() * 135, z, 0.22 + rnd() * 0.68, Math.floor(rnd() * palette.length));
      }
      for (let i = 0; i < (mobile ? 10 : 16); i++) {
        const z = z0 + rnd() * cellSize, side = i % 2 ? 1 : -1;
        gas.push({
          x: side * (200 + normal() * 90) + Math.sin(z * 0.004) * 72,
          y: Math.sin(z * 0.0026 + side) * 100 + normal() * 100,
          z, r: 240 + rnd() * 250, rot: (rnd() - 0.5) * 2.4,
          tex: Math.floor(rnd() * cloudsPerSection), a: 0.032 + rnd() * 0.034, phase: rnd() * TAU
        });
      }
      return { stars, gas };
    });
  }

  const planetColorBySection = [0, 1, 2, 3, 4, 5];
  const planetPositionBySection = [
    [0.24, 0.02],   // 01: Right (text Left)
    [-0.24, -0.08], // 02: Left  (text Low-Right)
    [0.24, 0.08],   // 03: Right (text High-Left)
    [-0.24, 0.0],   // 04: Left  (text Right)
    [0.24, -0.10],  // 05: Right (text Center)
    [-0.24, 0.02],  // 06: Left  (text Right)
  ];
  let currentPlanetSection = 0, currentPlanetCycle = 0;
  function makePlanet(id, cycle) {
    const slot = wrap(id, planetColorBySection.length);
    const section = storyTimeline[slot];
    const sectionCenterTravel = cycle * storyCycle + section.start + section.holdSpan / 2;
    const worldZ = sectionCenterTravel + planetHorizon - section.holdSpan / 2;
    const mobileScaleX = (mobile && W < H) ? 0.62 : 1;
    const [laneX, laneY] = planetPositionBySection[slot];
    return seeded(slot + 1, 0x89af3, () => {
      return {
        id: slot,
        worldX: laneX * W * planetHorizon / (F * mobileScaleX),
        worldY: laneY * H * planetHorizon / F,
        worldZ,
        r: 150,
        color: planetColorBySection[slot],
        spin: (slot % 2 === 0 ? 1 : -1) * (0.14 + rnd() * 0.08),
        phase: rnd() * TAU,
        ringed: slot === 2 || slot === 4,
        ringTilt: slot === 2 ? -0.32 : 0.28
      };
    });
  }

  function syncWorld(travelPos) {
    const k = Math.floor(travelPos / cellSize);
    if (k !== lastCell) {
      lastCell = k;
      const lo = k - 1, hi = k + Math.ceil(depth / cellSize) + 1;
      for (const id of cells.keys()) if (id < lo || id > hi) cells.delete(id);
      for (let id = lo; id <= hi; id++) if (!cells.has(id)) cells.set(id, makeCell(id));
      stars = []; gas = [];
      for (let id = lo; id <= hi; id++) {
        const c = cells.get(id);
        stars.push(...c.stars);
        gas.push(...c.gas);
      }
    }
    const p = currentPlanetSection;
    const cycle = currentPlanetCycle;
    if (p !== lastPlanetCell || cycle !== lastPlanetCycle) {
      lastPlanetCell = p;
      lastPlanetCycle = cycle;
      planetCells.clear();
      planetCells.set(p, makePlanet(p, cycle));
      objects = Array.from(planetCells.values());
    }
    for (const o of objects) {
      const dz = o.worldZ - travelPos;
      o.opacity = smooth(planetHorizon, planetHorizon - planetFadeDistance, dz);
    }
  }

  let meteor = null, nextMeteor = 1.6;
  function newMeteor() {
    const side = rnd() < 0.5 ? -1 : 1;
    const x = side === 1 ? (-0.08 + rnd() * 0.48) : (1.08 - rnd() * 0.48);
    const y = 0.05 + rnd() * 0.5;
    return { born: time, x, y, vx: side * (0.64 + rnd() * 0.23), vy: 0.17 + rnd() * 0.24, life: 1.05 + rnd() * 0.45, col: [0, 2, 4, 6][Math.floor(rnd() * 4)] };
  }

  // Modal lock check so wheel/touch inside HUD drawers never drives the space flight
  function isModalOpen() {
    return Array.from(document.querySelectorAll('.hud-backdrop')).some(
      el => !el.hidden && getComputedStyle(el).display !== 'none'
    );
  }

  let target = openingStoryPhase, travel = openingStoryPhase, storyTarget = openingStoryPhase, storyTravel = openingStoryPhase;
  let hover = 0, hoverTarget = 0, active = 0, activeTarget = 0;
  let mouseX = W / 2, mouseY = H / 2, mx = 0, my = 0, tx = 0, ty = 0;
  let lastInput = performance.now(), last = lastInput, time = 0, touch = null, velocity = 0;

  function move(delta) {
    if (isModalOpen()) return;
    const nextTarget = Math.max(openingStoryPhase, target + delta * STORY_TRAVEL_SCALE);
    const appliedDelta = nextTarget - target;
    target = nextTarget;
    storyTarget = Math.max(openingStoryPhase, storyTarget + appliedDelta);
    lastInput = performance.now();
  }
  function pointer(x, y) {
    mouseX = x; mouseY = y;
    tx = (x / W - 0.5) * 2;
    ty = (y / H - 0.5) * 2;
    activeTarget = 1;
  }

  addEventListener('pointermove', e => {
    if (e.pointerType !== 'touch' && touch === null) pointer(e.clientX, e.clientY);
  });
  document.documentElement.addEventListener('pointerleave', () => { activeTarget = 0; tx = ty = 0; });
  addEventListener('blur', () => { activeTarget = 0; hoverTarget = 0; touchFinish(); });
  addEventListener('wheel', e => {
    if (isModalOpen()) return;
    e.preventDefault();
    move(e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? H : 1) * 0.48);
  }, { passive: false });

  function beginFinger(x, y) { touch = { x, y, startX: x, startY: y, axis: null }; pointer(x, y); active = 1; lastInput = performance.now(); }
  function moveFinger(x, y) {
    if (touch === null || isModalOpen()) return;
    pointer(x, y);
    lastInput = performance.now();
    const dx = x - touch.startX, dy = y - touch.startY;
    if (!touch.axis && Math.max(Math.abs(dx), Math.abs(dy)) >= 7) {
      touch.axis = Math.abs(dy) > Math.abs(dx) ? 'y' : 'x';
      if (touch.axis === 'y') move(-dy * 2.25);
    } else if (touch.axis === 'y') {
      move((touch.y - y) * 2.25);
    }
    touch.x = x; touch.y = y;
  }
  function touchFinish() { touch = null; activeTarget = 0; tx = ty = 0; lastInput = performance.now(); }

  if (window.PointerEvent) {
    let finger = null;
    canvas.addEventListener('pointerdown', e => {
      if (isModalOpen() || e.pointerType === 'mouse' || (finger !== null && touch !== null)) return;
      finger = e.pointerId;
      beginFinger(e.clientX, e.clientY);
      try { canvas.setPointerCapture(finger); } catch (_) {}
    }, { passive: true });
    canvas.addEventListener('pointermove', e => { if (finger === e.pointerId) moveFinger(e.clientX, e.clientY); }, { passive: true });
    const end = e => { if (finger === e.pointerId) { finger = null; touchFinish(); } };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    canvas.addEventListener('lostpointercapture', end);
  }

  addEventListener('keydown', e => {
    if (isModalOpen()) return;
    if (['ArrowRight', 'ArrowLeft'].includes(e.key) &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      const total = chapters.length || 1;
      const cur = (typeof storyChapter === 'number' && storyChapter >= 0) ? storyChapter : 0;
      const nextIdx = e.key === 'ArrowRight' ? (cur + 1) % total : (cur - 1 + total) % total;
      warpToChapter(nextIdx);
      return;
    }
    if (['ArrowDown', 'PageDown', 'ArrowUp', 'PageUp', ' '].includes(e.key) &&
        !['BUTTON', 'A', 'INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      move(['ArrowUp', 'PageUp'].includes(e.key) ? -160 : 160);
    }
  });

  let camX = 0, camY = 0, yaw = 0, pitch = 0;
  function project(x, y, z, far = depth) {
    let dx = x - camX, dy = y - camY, dz = z - travel;
    if (mobile && W < H) dx *= 0.62;
    const X = dx - yaw * dz, Y = dy - pitch * dz, Z = dz + yaw * dx + pitch * dy;
    if (Z < 5 || dz < 5 || dz > far) return null;
    const scale = F / Z;
    return [W * 0.5 + X * scale, H * 0.5 + Y * scale, scale, Z, dz];
  }
  function visible(p, r) { return p && p[0] > -r && p[0] < W + r && p[1] > -r && p[1] < H + r; }

  function drawSprite(im, p, r, rot, a) {
    if (!visible(p, r * 1.4)) return;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(p[0], p[1]);
    ctx.rotate(rot);
    ctx.drawImage(im, -r, -r, r * 2, r * 2);
    ctx.restore();
  }

  const halos = palette.map(col => {
    const c = document.createElement('canvas');
    c.width = c.height = 40;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(20, 20, 0, 20, 20, 20);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.13, col);
    g.addColorStop(0.30, col + '50');
    g.addColorStop(1, col + '00');
    x.fillStyle = g;
    x.fillRect(0, 0, 40, 40);
    return c;
  });

  const sparkles = palette.map(col => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, '#fff');
    g.addColorStop(0.09, col);
    g.addColorStop(0.32, col + '30');
    g.addColorStop(1, col + '00');
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 64);
    for (let axis = 0; axis < 2; axis++) {
      x.save();
      x.translate(32, 32);
      x.rotate(axis * Math.PI / 2);
      const beam = x.createLinearGradient(-29, 0, 29, 0);
      beam.addColorStop(0, col + '00');
      beam.addColorStop(0.5, '#ffffff');
      beam.addColorStop(1, col + '00');
      x.fillStyle = beam;
      x.beginPath();
      x.moveTo(-29, 0); x.lineTo(0, -1.5); x.lineTo(29, 0); x.lineTo(0, 1.5);
      x.closePath();
      x.fill();
      x.restore();
    }
    return c;
  });

  const planetBuffers = new Map(), sphereGeometry = new Map();
function sphereData(n) {
    if (sphereGeometry.has(n)) return sphereGeometry.get(n);
    const c = Math.cos(0.20), s = Math.sin(0.20), a = [];
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const X = (x + 0.5 - n / 2) / (n * 0.47);
        const Y = (y + 0.5 - n / 2) / (n * 0.47);
        const r2 = X * X + Y * Y;
        if (r2 > 1) continue;
        const Z = Math.sqrt(1 - r2);
        const u = Math.atan2(X * c + Y * s, Z) / TAU + 0.5;
        const v = Math.asin(clamp(Y * c - X * s, -1, 1)) / Math.PI + 0.5;
        const sun = Math.max(0, -X * 0.52 - Y * 0.33 + Z * 0.787);
        const light = 0.16 + 0.94 * Math.pow(sun, 0.68);
        const rim = Math.pow(1 - Z, 3.5) * (0.22 + 0.78 * Math.max(0, -X * 0.65 - Y * 0.30 + Z * 0.55));
        a.push({ i: (y * n + x) * 4, u, v, light, rim, alpha: clamp((1 - Math.sqrt(r2)) * n * 0.47, 0, 1) });
      }
    }
    sphereGeometry.set(n, a);
    return a;
  }

  function drawPlanet(o, p, r) {
    if (r < 0.35) return;
    const map = planetMaps[o.color], air = atmosphereMap;
    const n = r < 18 ? 48 : r < 55 ? 96 : r < 110 ? 144 : mobile ? 160 : 216;
    let b = planetBuffers.get(o);
    if (!b || b.n !== n) {
      const c = document.createElement('canvas');
      c.width = c.height = n;
      const x = c.getContext('2d');
      b = { n, c, x, im: x.createImageData(n, n), last: -999 };
      planetBuffers.set(o, b);
    }

    if (time - b.last > 1 / (mobile ? 15 : 22)) {
      b.last = time;
      const d = b.im.data;
      const spin = o.phase / TAU + time * o.spin / TAU;
      const cloudSpin = o.phase / TAU + time * o.spin * 1.65 / TAU + 0.17;
      const glow = planetColors[o.color].air;
      const cloudColor = o.color === 0 ? [245, 249, 255] : glow;
      const cloudAmt = [0.38, 0.14, 0.18, 0.24, 0.10, 0.16][o.color];
      const rimAmt = [0.34, 0.28, 0.30, 0.24, 0.26, 0.30][o.color];
      for (const q of sphereData(n)) {
        const u = wrap(q.u + spin, 1);
        const v = clamp(q.v, 0, 0.99999);
        const k = (Math.floor(v * map.h) * map.w + Math.floor(u * map.w)) * 4;
        const ca = (Math.floor(v * air.h) * air.w + Math.floor(wrap(q.u + cloudSpin, 1) * air.w)) * 4;
        const cloud = (air.data[ca] / 255) * cloudAmt;
        for (let j = 0; j < 3; j++) {
          const surface = map.data[k + j];
          d[q.i + j] = clamp((surface * (1 - cloud) + cloudColor[j] * cloud) * q.light + glow[j] * q.rim * rimAmt, 0, 255);
        }
        d[q.i + 3] = Math.round(q.alpha * 255);
      }
      b.x.putImageData(b.im, 0, 0);
    }

    const alpha = clamp(o.opacity ?? 1, 0, 1);
    const [ar, ag, ab] = planetColors[o.color].air;

    // Subtle orbital HUD ring around selected worlds
    if (o.ringed && r > 14) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p[0], p[1]);
      ctx.rotate(o.ringTilt);
      ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, 0.34)`;
      ctx.lineWidth = Math.max(1.0, r * 0.03);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.55, r * 0.36, 0, 0, TAU);
      ctx.stroke();
      ctx.restore();
    }

    ctx.globalAlpha = alpha;
    ctx.drawImage(b.c, p[0] - r / 0.94, p[1] - r / 0.94, (r * 2) / 0.94, (r * 2) / 0.94);
    ctx.globalAlpha = 1;
  }

  function starDepthLayer(draw, x, y, z, margin) {
    let layer = -1;
    for (let i = 0; i < draw.length; i++) {
      const [, p, r] = draw[i], dx = x - p[0], dy = y - p[1], d2 = dx * dx + dy * dy, reach = r + margin;
      if (d2 > reach * reach) continue;
      const surfaceZ = p[3] - (r / p[2]) * Math.sqrt(Math.max(0, 1 - d2 / (r * r)));
      if (z < surfaceZ) layer = i;
    }
    return layer;
  }

  function paintDepthStar(s, x, y, r, a, near, pulse, glow, speedTrail, z) {
    ctx.globalAlpha = a;
    ctx.fillStyle = palette[s.col];
    if (r < 1.2) {
      ctx.fillRect(x - r * 0.5, y - r * 0.5, r, r);
    } else {
      ctx.drawImage(halos[s.col], x - r * 2.4, y - r * 2.4, r * 4.8, r * 4.8);
      ctx.globalAlpha = a * 0.7;
      ctx.fillRect(x - 0.45, y - 0.45, 0.9, 0.9);
    }
    if (near > 0.2 && ((pulse > 0.78 && s.r > 1.45) || (glow > 0.28 && s.r > 0.68))) {
      const size = clamp(r * (3.6 + glow * 5 + pulse * 1.8), 4, 26);
      ctx.globalAlpha = clamp(near * (pulse * 0.52 + glow * 0.95), 0, 0.92);
      ctx.drawImage(sparkles[s.col], x - size / 2, y - size / 2, size, size);
    }
    if (speedTrail && z < 200 && r > 1.3) {
      ctx.globalAlpha = a * 0.16;
      ctx.strokeStyle = palette[s.col];
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - (x - W * 0.5) * 0.018, y - (y - H * 0.5) * 0.018);
      ctx.stroke();
    }
  }

  function render(dt) {
    camX = 38 * Math.sin(travel * 0.0044 / STORY_TRAVEL_SCALE) + 18 * Math.sin(travel * 0.0018 / STORY_TRAVEL_SCALE) + mx * 7;
    camY = 19 * Math.sin(travel * 0.006 / STORY_TRAVEL_SCALE) - my * 5;
    yaw = 0.07 * Math.cos(travel * 0.0044 / STORY_TRAVEL_SCALE) + mx * 0.036 - 0.07;
    pitch = 0.045 * Math.sin(travel * 0.006 / STORY_TRAVEL_SCALE) + my * 0.035;

    syncWorld(travel);
    ctx.setTransform(D, 0, 0, D, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, W, H);

    ctx.globalCompositeOperation = 'screen';
    const cloudDraw = [];
    for (const o of gas) {
      const t = time * 0.22 + o.phase;
      const p = project(o.x + Math.sin(t) * 18 + Math.cos(t * 0.61) * 8, o.y + Math.cos(t * 0.82) * 14, o.z);
      if (!p || p[4] < 30 || p[4] > depth) continue;
      const r = Math.min(mobile ? W * 1.55 : W * 2.4, o.r * p[2]) * (1 + 0.055 * Math.sin(t * 0.73));
      if (visible(p, r * 1.4)) cloudDraw.push([o, p, r, t]);
    }
    cloudDraw.sort((a, b) => b[1][3] - a[1][3]);
    for (const [o, p, r, t] of cloudDraw) {
      const fade = smooth(30, 160, p[4]) * (1 - smooth(depth - 800, depth, p[4]));
      const baseAlpha = o.a * 2.15 * fade * (0.82 + 0.09 * Math.sin(t * 0.9));
      for (let s = 0; s < sectionClouds.length; s++) {
        if (nebulaWeights[s] < 0.015) continue;
        drawSprite(sectionClouds[s][o.tex % cloudsPerSection], p, r, o.rot + 0.16 * Math.sin(t * 0.65), baseAlpha * nebulaWeights[s]);
      }
    }

    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    const draw = [];
    for (const o of planetBuffers.keys()) if (!objects.includes(o)) planetBuffers.delete(o);
    for (const o of objects) {
      const p = project(o.worldX, o.worldY, o.worldZ, planetHorizon);
      if (!p) continue;
      const r = Math.min(H * 0.33, o.r * p[2]);
      if (o.opacity <= 0.01) continue;
      if (r >= 0.35 && visible(p, r * 1.2)) draw.push([o, p, r]);
    }
    draw.sort((a, b) => b[1][3] - a[1][3]);

    const foreground = draw.map(() => []);
    const radius = Math.max(mobile ? 96 : 92, Math.min(W, H) * (mobile ? 0.255 : 0.205));
    const repelStrength = mobile ? 122 : 158;
    const spring = 1 - Math.exp(-dt * 10);
    const speedTrail = Math.abs(velocity) > 85;

    for (const s of stars) {
      if (s.z - travel < 5 || s.z - travel > depth) { s.dx = s.dy = 0; continue; }
      const p = project(s.x, s.y, s.z);
      if (!p || !visible(p, 180)) { s.dx = 0; s.dy = 0; continue; }
      let x = p[0], y = p[1], force = 0, glow = 0, wantX = 0, wantY = 0;
      if (active > 0.0001 || hover > 0.0001) {
        const dx = x - mouseX, dy = y - mouseY, dist = Math.hypot(dx, dy) || 0.1;
        force = Math.max(0, 1 - dist / radius);
        const reach = 1 - smooth(350, 1250, p[4]);
        force = Math.pow(force, 1.72) * active * reach;
        const hx = x - W * 0.5, hy = y - H * 0.53, hd = Math.hypot(hx, hy) || 1;
        const push = hover * reach * (40 + 100 * Math.exp(-hd / Math.max(200, H * 0.65)));
        wantX = (dx / dist) * force * repelStrength + (hx / hd) * push;
        wantY = (dy / dist) * force * repelStrength + (hy / hd) * push;
        glow = active * reach * Math.pow(Math.max(0, 1 - dist / (radius * 1.15)), 1.25);
      }
      s.dx += (wantX - s.dx) * spring;
      s.dy += (wantY - s.dy) * spring;
      x += s.dx; y += s.dy;

      const near = smooth(5, 65, p[4]) * (1 - smooth(depth - 700, depth, p[4]));
      const tw = 0.5 + 0.5 * Math.sin(time * (1.15 + s.a * 2.4) + s.phase * 9);
      const pulse = Math.pow(tw, 9);
      const r = clamp(s.r * (0.48 + Math.min(1.85, p[2] * 0.30)), 0.45, 4.0) * (1 + force * 0.85 + pulse * 0.14);
      const a = clamp(s.a * (0.64 + 0.36 * tw) * near * (1 + glow * 1.8), 0, 1);

      const sparkSize = near > 0.2 && ((pulse > 0.78 && s.r > 1.45) || (glow > 0.28 && s.r > 0.68))
        ? clamp(r * (3.6 + glow * 5 + pulse * 1.8), 4, 26) / 2 : 0;
      const layer = starDepthLayer(draw, x, y, p[3], Math.max(r * 2.4, sparkSize));
      if (layer >= 0) foreground[layer].push([s, x, y, r, a, near, pulse, glow, speedTrail, p[3]]);
      else paintDepthStar(s, x, y, r, a, near, pulse, glow, speedTrail, p[3]);
    }

    ctx.globalAlpha = 1;
    for (let i = 0; i < draw.length; i++) {
      const [o, p, r] = draw[i];
      ctx.globalAlpha = o.opacity;
      drawPlanet(o, p, r);
      ctx.globalAlpha = 1;
      for (const q of foreground[i]) paintDepthStar(...q);
    }

    ctx.globalAlpha = 1;
    if (!reduced && !meteor && time >= nextMeteor) meteor = newMeteor();
    if (meteor) {
      const m = meteor, t = (time - m.born) / m.life;
      if (t >= 1) { meteor = null; nextMeteor = time + 3.8 + rnd() * 5.2; }
      else {
        const x = (m.x + m.vx * t) * W, y = (m.y + m.vy * t) * H;
        const tail = Math.min(0.21, t), qx = x - m.vx * tail * W, qy = y - m.vy * tail * H;
        const a = Math.min(1, t * 9, (1 - t) * 6), col = palette[m.col];
        if (a > 0) {
          ctx.globalAlpha = a * 0.85;
          const g = ctx.createLinearGradient(qx, qy, x, y);
          g.addColorStop(0, col + '00');
          g.addColorStop(0.65, col + '30');
          g.addColorStop(1, '#ffffff');
          ctx.strokeStyle = g;
          ctx.lineWidth = mobile ? 1 : 1.5;
          ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(qx, qy); ctx.lineTo(x, y); ctx.stroke();
          const r = mobile ? 5 : 7;
          ctx.drawImage(halos[m.col], x - r, y - r, r * 2, r * 2);
          ctx.globalAlpha = a;
          ctx.fillStyle = '#fff';
          ctx.fillRect(x - 0.6, y - 0.6, 1.2, 1.2);
          ctx.globalAlpha = 1;
        }
      }
    }

    ctx.fillStyle = edgeGradient;
    ctx.fillRect(0, 0, W, H);
  }

  /* =========================================================
     SCROLL-DRIVEN EDITORIAL CHAPTERS (MISSION AIRA A27)
     ========================================================= */
  const chapters = [
    {
      label: 'NATIONWIDE ROBOTICS CHAMPIONSHIP',
      short: '01 · Mission',
      title: ['AIRA A27'],
      telemetry: ['ADITYA DEGREE COLLEGE · KAKINADA · JAN 23, 2027 (07:30 AM)', 'REGISTRATION DEADLINE · JANUARY 08, 2027 (11:59 PM)', '2 COMPETITIONS · ₹3,00,000 TOTAL PRIZE POOL'],
      side: 'left',
      span: 460,
    },
    {
      label: 'COMPETITION 01 · ZERO HUMAN TOUCH',
      short: '02 · Comet Chase',
      title: ['COMET', 'CHASE'],
      subtitleFirst: true,
      telemetry: ['Autonomous Robotics', '1ST ₹1,00,000 · 2ND ₹50,000'],
      side: 'low-right',
      span: 460,
      actions: [
        { label: 'Register Comet Chase', primary: true, action: 'register', cat: 'autonomous' },
        { label: 'Rulebook PDF', href: './assets/rulebook_1.pdf' },
      ],
    },
    {
      label: 'COMPETITION 02 · 2V2 KNOCKOUT',
      short: '03 · Galactic Goal',
      title: ['GALACTIC', 'GOAL'],
      subtitleFirst: true,
      telemetry: ['Robo Football', '1ST ₹1,00,000 · 2ND ₹50,000'],
      side: 'high-left',
      span: 460,
      actions: [
        { label: 'Register Galactic Goal', primary: true, action: 'register', cat: 'robo_football' },
        { label: 'Rulebook PDF', href: './assets/rulebook_2.pdf' },
      ],
    },
    {
      label: 'PURPOSE & VISION',
      short: '04 · About',
      title: ['BUILT BY MAKERS', 'PROVEN ON TRACK'],
      telemetry: ['BEYOND TEXTBOOK THEORY · REAL ENGINEERING UNDER PRESSURE', 'TURN YOUR CODE, SENSORS & HARDWARE INTO ARENA-READY MACHINES', 'HOSTED BY DEPT. OF AI · ADITYA DEGREE COLLEGE · ADITYA ROBOVERSE'],
      side: 'right',
      span: 460,
    },
    {
      label: 'PARTICIPANT PERKS & LOGISTICS',
      short: '05 · Perks & Stay',
      title: ['PERKS', '& STAY'],
      telemetry: ['₹3,00,000 TOTAL PRIZE POOL ACROSS BOTH ARENAS', 'BUILT FOR TEAMS FROM PRACTICE RUNS TO FINALS', ''],
      side: 'left',
      span: 520,
    },
    {
      label: 'COMPETITION CHECK-IN & CONTACT',
      short: '06 · Contact',
      title: ['YOUR BOT', 'OUR ARENA'],
      telemetry: ['COMPETITION CHECK-IN 07:30-10:00 AM · ADITYA DEGREE COLLEGE, KAKINADA', '', ''],
      side: 'right',
      span: 520,
    },
  ];

  const story = document.getElementById('story');
  const storyEyebrow = document.getElementById('storyEyebrow');
  const storyTitle = document.getElementById('storyTitle');
  const storyLines = storyTitle.querySelectorAll('.story-line');
  const storyActions = document.getElementById('storyActions');
  const storyPanelExtra = document.getElementById('storyPanelExtra');
  const chapterRail = document.getElementById('chapterRail');

  const FADE_SPAN = 64 * STORY_TRAVEL_SCALE;
  const SECTION_HOLD_EXTENSION = 72 * STORY_TRAVEL_SCALE;
  const TRANSITION_BUFFER = 160 * STORY_TRAVEL_SCALE;
  const storyTimeline = chapters.reduce((list, c) => {
    const start = list.length ? list[list.length - 1].end : 0;
    const holdSpan = (c.span || 460) * STORY_TRAVEL_SCALE + SECTION_HOLD_EXTENSION;
    const span = holdSpan + TRANSITION_BUFFER;
    list.push({ start, end: start + span, holdSpan, span, c });
    return list;
  }, []);
  const storyCycle = storyTimeline[storyTimeline.length - 1].end;

  let storyChapter = null, lastActiveSlot = 0, storyVisible = false, lastStoryAlpha = null, lastInteractive = false;

  // Build Chapter Quick-Warp Rail
  const railDots = storyTimeline.map((entry, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chapter-dot' + (idx === 0 ? ' active' : '');
    
    btn.dataset.label = entry.c.short;
    btn.setAttribute('aria-label', 'Warp to ' + entry.c.short);
    btn.addEventListener('click', () => warpToChapter(idx));
    chapterRail.appendChild(btn);
    return btn;
  });

  function warpToChapter(slotIdx) {
    const cycle = Math.floor(storyTarget / storyCycle);
    const currentLocal = wrap(storyTarget, storyCycle);
    const foundCurrent = storyTimeline.findIndex(e => currentLocal < e.end);
    const currentSlot = foundCurrent === -1 ? 0 : foundCurrent;
    const entry = storyTimeline[slotIdx];
    const targetCycle = (slotIdx === 0 && currentSlot === chapters.length - 1) ? cycle + 1 : cycle;
    const desired = targetCycle * storyCycle + entry.start +
      Math.min(110 * STORY_TRAVEL_SCALE, Math.floor(entry.holdSpan * 0.25));
    const delta = desired - storyTarget;
    storyTarget = Math.max(openingStoryPhase, desired);
    target = Math.max(openingStoryPhase, target + delta);
    lastInput = performance.now();
  }

  function buildTitle(c) {
    let i = 0;
    storyTitle.setAttribute('aria-label', c.title.join(' '));
    for (let row = 0; row < storyLines.length; row++) {
      const line = storyLines[row];
      line.textContent = '';
      line.setAttribute('aria-hidden', 'true');
      const text = c.title[row] || '';
      for (const char of Array.from(text)) {
        if (char === ' ') {
          line.appendChild(document.createTextNode(' '));
          continue;
        }
        const letter = document.createElement('span');
        letter.className = 'story-letter';
        letter.textContent = char;
        letter.style.setProperty('--delay', i++ * 17 + 'ms');
        line.appendChild(letter);
      }
    }
  }

  function buildActions(c) {
    storyActions.innerHTML = '';
    for (const act of c.actions || []) {
      const el = document.createElement(act.href ? 'a' : 'button');
      el.className = 'story-pill' + (act.primary ? ' primary' : '');
      el.textContent = act.label;
      if (act.href) {
        el.href = act.href;
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
      } else {
        el.type = 'button';
        if (act.action === 'register') {
          el.disabled = false;
          el.setAttribute('aria-disabled', String(!REGISTRATION_OPEN));
          el.classList.toggle('reg-frozen', !REGISTRATION_OPEN);
          el.dataset.regCta = act.cat || '';
        }
        el.addEventListener('click', () => window.__missionAction(act.action, act.cat));
      }
      storyActions.appendChild(el);
    }
  }

  function buildStoryPanelExtra(slot) {
    if (!storyPanelExtra) return;
    if (slot === 4) {
      storyPanelExtra.innerHTML = `
        <div class="story-prize-grid">
          <article class="story-prize-card">
            <small>What Every Team Gets</small>
            <strong>Participant &amp; Event Perks</strong>
            <p>Lunch &amp; snacks on Jan 23 for all participants, official participation certificates &amp; track practice from 07:30 AM - 08:30 AM on 23rd Jan 2027 (first-come, first-served).</p>
          </article>
          <article class="story-prize-card">
            <small>Outstation Hospitality</small>
            <strong>Accommodation · ₹250 / Day</strong>
            <p>₹250 per member / day including breakfast, lunch &amp; dinner (payable at the hospitality desk).</p>
          </article>
        </div>`;
      storyPanelExtra.hidden = false;
    } else if (slot === 5) {
      storyPanelExtra.innerHTML = `
        <div class="story-dir-grid">
          ${CONTACT_DIRECTORY.map(grp => `
            <article class="story-dir-group">
              <small>${grp.group}</small>
              ${grp.entries.map(p => `<p>${p.name} - <a href="tel:${p.phone.replace(/\s+/g, '')}">${p.phone}</a></p>`).join('')}
              ${grp.email ? `<p>Email: <a href="mailto:${grp.email}">${grp.email}</a></p>` : ''}
            </article>
          `).join('')}
        </div><p class="story-dir-email">Official Contact: <a href="mailto:aira2027.adc@gmail.com">aira2027.adc@gmail.com</a></p>`;
      storyPanelExtra.hidden = false;
    } else {
      storyPanelExtra.replaceChildren();
      storyPanelExtra.hidden = true;
    }
  }

  function updateStory(sm) {
    storyTravel += (storyTarget - storyTravel) * sm;
    const cycle = Math.floor(storyTravel / storyCycle);
    const rawLocal = wrap(storyTravel, storyCycle);
    const local = rawLocal >= storyCycle ? 0 : rawLocal;
    const foundSlot = storyTimeline.findIndex(e => local < e.end);
    const slot = foundSlot === -1 ? 0 : foundSlot;
    const entry = storyTimeline[slot];
    const idx = cycle * chapters.length + slot;
    const phase = local - entry.start;
    const transition = smooth(entry.holdSpan, entry.span, phase);
    const a = smooth(0, FADE_SPAN, phase) *
      (1 - smooth(entry.holdSpan - FADE_SPAN, entry.holdSpan, phase));
    currentPlanetSection = slot;
    currentPlanetCycle = cycle;
    const sectionPigmentScale = [1.0, 0.78, 1.0, 1.0, 1.0, 0.78]; // [01, 02, 03, 04, 05, 06]
    const nextSlot = (slot + 1) % chapters.length;
    nebulaWeights.fill(0);
    nebulaWeights[slot] = (1 - transition) * (sectionPigmentScale[slot] ?? 1);
    nebulaWeights[nextSlot] = transition * (sectionPigmentScale[nextSlot] ?? 1);

    if (slot !== lastActiveSlot) {
      lastActiveSlot = slot;
      railDots.forEach((d, k) => d.classList.toggle('active', k === slot));
    }

    if (idx !== storyChapter) {
      storyChapter = idx;
      const c = entry.c;
      if (matchMedia('(max-width:720px),(pointer:coarse)').matches && storyVisible) {
        story.classList.remove('visible');
        storyVisible = false;
        void story.offsetWidth;
      }
      story.dataset.side = c.side;
      if (slot === 0) {
        storyEyebrow.innerHTML = `<span style="display:block">${c.label}</span><span style="display:block;color:#ffffff;margin-top:4px">MISSION</span>`;
      } else {
        storyEyebrow.textContent = c.label;
      }
      buildTitle(c);
      buildActions(c);
      buildStoryPanelExtra(slot);
      window.__syncOrbitHoldByChapter?.(idx);
      const primaryEl = document.getElementById('telemetryPrimary');
      primaryEl.textContent = c.telemetry[0];
      primaryEl.classList.toggle('is-subtitle', Boolean(c.subtitleFirst));
      document.getElementById('telemetrySecondary').textContent = c.telemetry[1];
      const numeric = document.getElementById('telemetryNumeric');
      if (slot === 0 && c.telemetry[2]) {
        numeric.hidden = false;
        numeric.innerHTML = `<span style="color:#facc15;font-size:14px;">&#9733;</span> <span>${c.telemetry[2]}</span>`;
        numeric.style.cssText = 'display:inline-flex;align-items:center;gap:8px;margin-top:8px;padding:7px 15px;border-radius:999px;font-size:13px;font-weight:700;letter-spacing:0.14em;color:#ffffff;background:linear-gradient(90deg,rgba(56,189,248,0.24),rgba(250,204,21,0.18));border:1px solid rgba(56,189,248,0.75);box-shadow:0 0 24px rgba(56,189,248,0.38),inset 0 0 12px rgba(255,255,255,0.08);text-shadow:0 0 12px rgba(56,189,248,0.85);';
      } else {
        numeric.textContent = c.telemetry[2] || '';
        numeric.hidden = !c.telemetry[2];
        numeric.style.cssText = '';
      }
      railDots.forEach((d, k) => d.classList.toggle('active', k === slot));
    }

    const alpha = a.toFixed(3);
    if (alpha !== lastStoryAlpha) {
      lastStoryAlpha = alpha;
      story.style.setProperty('--story-alpha', alpha);
      story.style.setProperty('--story-offset', (reduced ? 0 : (1 - a) * 14) + 'px');
    }

    const vis = a > 0.01;
    if (vis !== storyVisible) {
      storyVisible = vis;
      story.classList.toggle('visible', vis);
      story.setAttribute('aria-hidden', String(!vis));
    }
    const inter = a > 0.45;
    if (inter !== lastInteractive) {
      lastInteractive = inter;
      story.classList.toggle('interactive', inter);
    }
  }

  /* =========================================================
     FRAME LOOP & TELEMETRY READOUTS
     ========================================================= */
  const distanceEl = document.getElementById('distance');
  const sectorEl = document.getElementById('sector');
  let lastDraw = 0, frames = 0, lastReadout = 0, sceneFrame = 0;

  function frame(now) {
    sceneFrame = 0;
    if (document.hidden) return;
    if (mobile && now - lastDraw < 31) {
      sceneFrame = requestAnimationFrame(frame);
      return;
    }
    lastDraw = now;
    const dt = Math.min(0.10, (now - last) / 1000);
    last = now;
    const sm = 1 - Math.exp(-dt * 5);
    mx += (tx - mx) * sm;
    my += (ty - my) * sm;
    active += (activeTarget - active) * sm;
    hover += (hoverTarget - hover) * sm;

    if (!reduced && !isModalOpen() && now - lastInput > 2200 && hoverTarget === 0 && touch === null) {
      const drift = dt * (mobile ? 18 : 11);
      target += drift;
      storyTarget += drift;
    }

    const old = travel;
    travel += (target - travel) * sm;
    velocity += ((travel - old) / Math.max(dt, 0.001) - velocity) * sm;
    time += dt * (reduced ? 0 : 1);

    updateStory(sm);
    render(dt);
    frames++;

    if (!canvas.classList.contains('ready')) {
      canvas.classList.add('ready');
      document.documentElement.classList.add('running');
    }

    if (now - lastReadout >= 80 || frames === 1) {
      lastReadout = now;
      const distance = 10000 + Math.floor(Math.max(0, travel - openingStoryPhase));
      distanceEl.textContent = 'FLIGHT - +' + String(distance).padStart(5, '0') + ' AU';
      sectorEl.textContent = [
        '01 / LAUNCH SECTOR',
        '02 / COMET CHASE SECTOR',
        '03 / GALACTIC GOAL ORBIT',
        '04 / MAKER NEBULA',
        '05 / PERKS & PRIZES',
        '06 / CHECK-IN & CONTACT',
      ][currentPlanetSection];
    }

    if (filter && audio && Math.abs(hover - audioHover) > 0.025) {
      audioHover = hover;
      filter.frequency.setTargetAtTime(1650 - 1150 * hover, audio.currentTime, 0.4);
    }
    sceneFrame = requestAnimationFrame(frame);
  }

  if (mobile) document.querySelector('.controls span').textContent = 'SWIPE TO EXPLORE';

  function resetFlight() {
    target = openingStoryPhase; travel = openingStoryPhase;
    storyTarget = openingStoryPhase; storyTravel = openingStoryPhase;
    hoverTarget = 0; lastInput = performance.now();
  }
  document.getElementById('home').addEventListener('click', e => {
    e.preventDefault();
    resetFlight();
    flash('Flight reset to Launchpad Kakinada');
  });

  // Notice Toast
  const notice = document.getElementById('notice');
  let noticeTimer;
  function flash(text) {
    notice.textContent = text;
    notice.classList.add('on');
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => notice.classList.remove('on'), 2600);
  }
  window.__flash = flash;
  window.__warpToChapter = warpToChapter;

  /* =========================================================
     SYNTHESIZED WEB AUDIO SCORE (ASTRAL)
     ========================================================= */
  let audio = null, gain = null, filter = null, playing = false, audioHover = 0;
  function buildSpaceSound() {
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) throw new Error('Web Audio unavailable');
    audio = new A();
    gain = audio.createGain(); gain.gain.value = 0;
    filter = audio.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 1650; filter.Q.value = 0.25;
    const high = audio.createBiquadFilter(); high.type = 'highpass'; high.frequency.value = 32;
    const comp = audio.createDynamicsCompressor(); comp.threshold.value = -20; comp.ratio.value = 3;
    filter.connect(high); high.connect(comp); comp.connect(gain); gain.connect(audio.destination);

    const bus = audio.createGain(); bus.gain.value = 0.7; bus.connect(filter);
    const sr = audio.sampleRate, N = Math.floor(sr * 3.4), ir = audio.createBuffer(2, N, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      let soft = 0;
      for (let i = 0; i < N; i++) {
        soft = 0.65 * soft + 0.35 * (Math.random() * 2 - 1);
        d[i] = soft * Math.pow(1 - i / N, 2.5) * 0.65;
      }
    }
    const hall = audio.createConvolver(); hall.buffer = ir;
    const wet = audio.createGain(); wet.gain.value = 0.38;
    bus.connect(hall); hall.connect(wet); wet.connect(filter);

    const chords = [[38, 45, 50, 53, 57], [36, 43, 48, 50, 55], [41, 48, 53, 55, 60], [34, 41, 46, 50, 53], [39, 46, 51, 53, 58], [36, 43, 48, 51, 58]];
    const hz = n => 440 * Math.pow(2, (n - 69) / 12);
    const wave = audio.createPeriodicWave(new Float32Array([0, 0, 0, 0, 0, 0, 0, 0]), new Float32Array([0, 1, 0.31, 0.18, 0.10, 0.04, 0.025, 0.015]));
    const t0 = audio.currentTime + 0.08, period = 14;
    const voices = chords[0].map((_, i) => {
      const o = audio.createOscillator(), v = audio.createGain();
      o.setPeriodicWave(wave);
      o.detune.value = [0, -3, 2, -2, 4][i];
      v.gain.value = 0;
      o.connect(v);
      if (audio.createStereoPanner) {
        const p = audio.createStereoPanner();
        p.pan.value = [0, -0.36, 0.34, -0.55, 0.52][i];
        v.connect(p); p.connect(bus);
      } else v.connect(bus);
      o.start(t0);
      return { o, v };
    });

    const volumes = [0.095, 0.045, 0.038, 0.027, 0.025];
    let scheduled = 0;
    function schedule() {
      const until = audio.currentTime + 18;
      while (t0 + scheduled * period < until) {
        const k = scheduled++, ch = chords[k % chords.length], t = t0 + k * period;
        voices.forEach(({ o, v }, i) => {
          const g = v.gain, base = volumes[i];
          o.frequency.setValueAtTime(hz(ch[i]), t);
          g.setValueAtTime(0.0001, t);
          g.linearRampToValueAtTime(base, t + 3.4 + i * 0.35);
          g.linearRampToValueAtTime(base * 0.86, t + period - 3.1);
          g.linearRampToValueAtTime(0.0001, t + period - 0.06);
        });
      }
    }
    schedule();
    setInterval(() => { if (audio && audio.state === 'running') schedule(); }, 900);

    const pedal = audio.createOscillator(), pv = audio.createGain();
    pedal.type = 'sine'; pedal.frequency.value = 36.708; pv.gain.value = 0.038;
    pedal.connect(pv); pv.connect(bus); pedal.start(t0);

    const pulse = audio.createOscillator(), pg = audio.createGain();
    pulse.type = 'sine'; pulse.frequency.value = 0.38; pg.gain.value = 0.013;
    pulse.connect(pg); pg.connect(pv.gain); pulse.start(t0);
  }

  const soundBtn = document.getElementById('sound');
  let audioBusy = false;
  soundBtn.addEventListener('click', async () => {
    if (audioBusy) return;
    audioBusy = true;
    try {
      if (!audio) buildSpaceSound();
      await audio.resume();
      playing = !playing;
      gain.gain.cancelScheduledValues(audio.currentTime);
      gain.gain.setTargetAtTime(playing ? 0.78 : 0, audio.currentTime, 0.45);
      soundBtn.setAttribute('aria-pressed', String(playing));
      flash(playing ? 'Ambient telemetry audio enabled' : 'Audio muted');
    } catch {
      flash('Audio unavailable in this browser');
    } finally {
      audioBusy = false;
    }
  });

  function startLoop() {
    if (!sceneFrame && !document.hidden) {
      last = performance.now();
      sceneFrame = requestAnimationFrame(frame);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(sceneFrame); sceneFrame = 0; }
    else startLoop();
  });
  window.addEventListener('pageshow', () => { resize(); startLoop(); });
  window.addEventListener('load', () => { resize(); startLoop(); });

  window.__astral = {
    get travel() { return travel; },
    get storyChapter() { return storyChapter; },
    get chapters() { return chapters.map(c => c.short); },
    warpToChapter,
  };

  resize();
  startLoop();
})();

/* =========================================================
   PROXIMITY RINGS, NAV SCRAMBLE, MAGNETIC PULL & COMET CURSOR
   ========================================================= */
(() => {
  const ns = 'http://www.w3.org/2000/svg';
  const buttons = [...document.querySelectorAll('.social, #sound, #headerRegisterBtn')];
  const make = (name, attrs) => {
    const n = document.createElementNS(ns, name);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    return n;
  };
  const rings = buttons.map((el, i) => {
    const id = 'astral-ring-' + i;
    const svg = make('svg', { class: 'proximity-ring', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
    const defs = make('defs', {});
    const g = make('radialGradient', { id, gradientUnits: 'userSpaceOnUse', cx: 50, cy: 0, r: 72 });
    for (const [offset, opacity] of [['0%', '1'], ['25%', '.9'], ['70%', '.24'], ['100%', '0']]) {
      g.appendChild(make('stop', { offset, 'stop-color': '#38bdf8', 'stop-opacity': opacity }));
    }
    defs.appendChild(g);
    svg.append(defs, make('rect', { x: 1.5, y: 1.5, width: 97, height: 97, rx: 48.5, fill: 'none', stroke: 'url(#' + id + ')', 'stroke-width': '2.15' }));
    el.appendChild(svg);
    return { el, g };
  });

  let x = 0, y = 0, queued = false;
  function paint() {
    queued = false;
    for (const { el, g } of rings) {
      const b = el.getBoundingClientRect();
      if (!b.width) continue;
      const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
      const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy);
      const edge = Math.max(0, d - Math.max(b.width, b.height) / 2);
      const reach = Math.max(0, 1 - edge / 92);
      el.style.setProperty('--proximity', (reach * reach).toFixed(3));
      const scale = 50 / Math.max(1, d);
      g.setAttribute('cx', 50 + dx * scale);
      g.setAttribute('cy', 50 + dy * scale);
    }
  }
  function track(e) {
    if (e.pointerType === 'touch') return;
    x = e.clientX; y = e.clientY;
    if (!queued) { queued = true; requestAnimationFrame(paint); }
  }
  function clear() { for (const { el } of rings) el.style.setProperty('--proximity', '0'); }
  window.addEventListener('pointermove', track, { passive: true });
  document.documentElement.addEventListener('pointerleave', clear);
  window.addEventListener('blur', clear);
})();

// Character-by-character Nav Scramble
(() => {
  const symbols = '!#%&*+?/@$<>[]{}=~';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  for (const el of document.querySelectorAll('nav > span')) {
    const word = el.textContent.trim().toUpperCase();
    el.classList.add('scramble-item');
    el.setAttribute('aria-label', word);
    el.textContent = '';
    const cells = Array.from(word, char => {
      const slot = document.createElement('span'), size = document.createElement('span'), glyph = document.createElement('span');
      slot.className = 'scramble-cell'; size.className = 'scramble-size'; glyph.className = 'scramble-glyph';
      size.textContent = char; glyph.textContent = char;
      slot.setAttribute('aria-hidden', 'true');
      slot.append(size, glyph);
      el.append(slot);
      return glyph;
    });
    let raf = 0;
    const restore = () => cells.forEach((g, i) => { g.textContent = word[i]; g.classList.remove('scrambling'); });
    function run() {
      cancelAnimationFrame(raf);
      if (reduced.matches) { restore(); return; }
      const start = performance.now();
      let lastTick = -1;
      function tick(now) {
        const elapsed = Math.max(0, now - start), stagger = 85, duration = 220, step = Math.floor(elapsed / 60);
        const finished = elapsed >= (word.length - 1) * stagger + duration;
        if (step !== lastTick || finished) {
          lastTick = step;
          cells.forEach((g, i) => {
            const age = elapsed - i * stagger;
            const changing = age >= 0 && age < duration;
            g.textContent = changing ? symbols[Math.floor(Math.random() * symbols.length)] : word[i];
            g.classList.toggle('scrambling', changing);
          });
        }
        if (!finished) raf = requestAnimationFrame(tick);
        else restore();
      }
      tick(start);
    }
    el.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') run(); });
  }
})();

// Magnetic Spring Pull
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const items = Array.from(
    document.querySelectorAll('.header-end .menu, #headerRegisterBtn, .social, #sound, nav > .scramble-item'),
    el => ({ el, x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0 })
  );
  let raf = 0, last = 0;
  function wake() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } }
  function step(now) {
    raf = 0;
    const dt = Math.min(1 / 30, Math.max(1 / 240, (now - last) / 1000));
    last = now;
    let moving = false;
    for (const q of items) {
      for (let j = 0; j < 3; j++) {
        const h = dt / 3;
        q.vx += (220 * (q.tx - q.x) - 26 * q.vx) * h;
        q.vy += (220 * (q.ty - q.y) - 26 * q.vy) * h;
        q.x += q.vx * h;
        q.y += q.vy * h;
      }
      if (Math.abs(q.x - q.tx) + Math.abs(q.y - q.ty) + Math.abs(q.vx) + Math.abs(q.vy) < 0.06) {
        q.x = q.tx; q.y = q.ty; q.vx = q.vy = 0;
      } else moving = true;
      q.el.style.translate = (q.x || q.y) ? `${q.x.toFixed(2)}px ${q.y.toFixed(2)}px` : '';
    }
    if (moving) raf = requestAnimationFrame(step);
  }
  function reset() { for (const q of items) { q.tx = q.ty = 0; } wake(); }
  function move(e) {
    if (e.pointerType === 'touch' || reduced.matches || document.querySelector('.hud-backdrop:not([hidden])')) {
      reset(); return;
    }
    let best = null, weight = 0, dx = 0, dy = 0;
    for (const q of items) {
      const b = q.el.getBoundingClientRect();
      if (!b.width || !b.height) continue;
      const x = e.clientX - (b.left + b.width / 2 - q.x);
      const y = e.clientY - (b.top + b.height / 2 - q.y);
      const d = Math.hypot(x, y), reach = Math.max(b.width, b.height) / 2 + 40;
      const w = Math.max(0, 1 - d / reach);
      if (w > weight) { best = q; weight = w; dx = x; dy = y; }
    }
    for (const q of items) q.tx = q.ty = 0;
    if (best) {
      const d = Math.hypot(dx, dy), pull = Math.min(11, d * 0.38) * Math.min(1, weight * 1.8), f = pull / Math.max(1, d);
      best.tx = dx * f; best.ty = dy * f;
    }
    wake();
  }
  window.addEventListener('pointermove', move, { passive: true });
  document.documentElement.addEventListener('pointerleave', reset);
  window.addEventListener('pointercancel', reset);
  window.addEventListener('blur', reset);
})();

// Bounded Comet Cursor Trail
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const SIZE = 288, C = SIZE / 2, LIFE = 310, LENGTH = 126, MAX = 42, SPARK_MAX = 36;
  const layer = document.createElement('canvas');
  layer.id = 'cometCursor'; layer.setAttribute('aria-hidden', 'true');
  const ctx = layer.getContext('2d');
  if (!ctx) return;
  document.body.appendChild(layer);

  let dpr = 1, points = [], sparks = [], head = null, raf = 0, active = false;
  function resize() {
    dpr = Math.min(2, Math.max(1, devicePixelRatio || 1));
    layer.width = layer.height = Math.round(SIZE * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (active) wake();
  }
  function wake() { if (!raf) raf = requestAnimationFrame(paint); }
  function clear() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0; active = false; head = null; points = []; sparks = [];
    document.documentElement.classList.remove('comet-active');
    ctx.clearRect(0, 0, SIZE, SIZE);
  }
  function move(e) {
    if (e.pointerType === 'touch' || reduced.matches) { clear(); return; }
    const now = performance.now(), x = e.clientX, y = e.clientY;
    if (!head || now - head.t > LIFE) { points = []; head = { x, y, t: now }; }
    else if (Math.hypot(x - head.x, y - head.y) > 0.25) {
      const prev = head, dist = Math.hypot(x - prev.x, y - prev.y);
      if (dist > 240) points = [];
      else {
        const steps = Math.min(24, Math.max(1, Math.ceil(dist / 6)));
        for (let j = 0; j < steps; j++) {
          const f = j / steps;
          points.push({ x: prev.x + (x - prev.x) * f, y: prev.y + (y - prev.y) * f, t: prev.t + (now - prev.t) * f });
        }
      }
      const count = Math.min(3, Math.max(1, Math.ceil(dist / 18)));
      for (let i = 0; i < count; i++) {
        const f = Math.random();
        sparks.push({
          x: prev.x + (x - prev.x) * f,
          y: prev.y + (y - prev.y) * f,
          vx: (Math.random() - 0.5) * 34,
          vy: (Math.random() - 0.5) * 34,
          t: now,
          life: 170 + Math.random() * 170,
          size: 0.6 + Math.random() * 1.1
        });
      }
      if (sparks.length > SPARK_MAX) sparks.splice(0, sparks.length - SPARK_MAX);
      head = { x, y, t: now };
      if (points.length > MAX) points.splice(0, points.length - MAX);
    }
    if (!active) { active = true; document.documentElement.classList.add('comet-active'); }
    layer.style.transform = `translate3d(${head.x - C}px,${head.y - C}px,0)`;
    wake();
  }
  function paint(now) {
    raf = 0;
    if (!active || !head) return;
    ctx.clearRect(0, 0, SIZE, SIZE);
    points = points.filter(p => now - p.t < LIFE);
    const path = [{ x: C, y: C, t: head.t, d: 0 }];
    let prev = head, total = 0;
    for (let i = points.length - 1; i >= 0; i--) {
      const p = points[i], dx = p.x - prev.x, dy = p.y - prev.y, dist = Math.hypot(dx, dy);
      if (dist < 0.05) continue;
      const left = LENGTH - total;
      if (left <= 0) break;
      const f = Math.min(1, left / dist);
      total += dist * f;
      path.push({ x: prev.x + dx * f - head.x + C, y: prev.y + dy * f - head.y + C, t: prev.t + (p.t - prev.t) * f, d: total });
      prev = p;
      if (f < 1) break;
    }
    const fade = Math.max(0, 1 - (now - head.t) / LIFE);
    if (path.length > 1 && fade > 0) {
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (let i = path.length - 1; i > 0; i--) {
        const a = path[i], b = path[i - 1], k = Math.max(0, 1 - (a.d + b.d) / 2 / LENGTH);
        const age = Math.max(0, 1 - (now - (a.t + b.t) / 2) / LIFE), strength = Math.pow(k, 1.15) * age * fade;
        if (strength < 0.005) continue;
        const ex = i === 1 ? b.x : (b.x + path[i - 2].x) / 2, ey = i === 1 ? b.y : (b.y + path[i - 2].y) / 2;
        const sx = i === path.length - 1 ? a.x : (a.x + b.x) / 2, sy = i === path.length - 1 ? a.y : (a.y + b.y) / 2;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(b.x, b.y, ex, ey);
        ctx.strokeStyle = `rgba(86,118,184,${strength * 0.16})`; ctx.lineWidth = 0.5 + 9 * k; ctx.stroke();
        ctx.strokeStyle = `rgba(146,205,255,${strength * 0.42})`; ctx.lineWidth = 0.4 + 4.3 * k; ctx.stroke();
        ctx.strokeStyle = `rgba(241,249,255,${strength * 0.92})`; ctx.lineWidth = 0.3 + 1.8 * k; ctx.stroke();
      }
    }
    sparks = sparks.filter(s => now - s.t < s.life);
    for (const s of sparks) {
      const age = (now - s.t) / s.life;
      const x = s.x + s.vx * age * 0.17 - head.x + C;
      const y = s.y + s.vy * age * 0.17 - head.y + C;
      ctx.globalAlpha = (1 - age) * 0.8;
      ctx.fillStyle = age < 0.5 ? '#eaf5ff' : '#9db9e8';
      ctx.beginPath();
      ctx.arc(x, y, s.size * (1 - age * 0.4), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    const halo = ctx.createRadialGradient(C, C, 0, C, C, 11);
    halo.addColorStop(0, 'rgba(255,255,255,.96)');
    halo.addColorStop(0.24, 'rgba(220,237,255,.70)');
    halo.addColorStop(0.52, 'rgba(120,156,225,.22)');
    halo.addColorStop(1, 'rgba(120,156,225,0)');
    ctx.fillStyle = halo; ctx.fillRect(C - 11, C - 11, 22, 22);
    ctx.fillStyle = '#f7fbff'; ctx.beginPath(); ctx.arc(C, C, 2.35, 0, Math.PI * 2); ctx.fill();
    if ((points.length && fade > 0) || sparks.length) wake();
    else points = [];
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', move, { passive: true });
  window.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') clear(); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', clear);
  window.addEventListener('blur', clear);
  document.addEventListener('visibilitychange', () => { if (document.hidden) clear(); });
})();

/* =========================================================
   MISSION AIRA A27 - INTERACTIVE HUD DRAWERS & REGISTRATION
   ========================================================= */
(() => {
  // 1. Compact Offline QR Code Matrix Generator (Byte Mode, Version 3, ECC-L)
  function generateQrSvg(text) {
    const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x; LOG[x] = i;
      x <<= 1; if (x & 256) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
    const gfMul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);

    function rsPoly(deg) {
      let p = [1];
      for (let i = 0; i < deg; i++) {
        const next = new Array(p.length + 1).fill(0);
        for (let j = 0; j < p.length; j++) {
          next[j] ^= p[j];
          next[j + 1] ^= gfMul(p[j], EXP[i]);
        }
        p = next;
      }
      return p;
    }

    function rsEncode(data, ecLen) {
      const gen = rsPoly(ecLen);
      const res = new Uint8Array(data.length + ecLen);
      res.set(data);
      for (let i = 0; i < data.length; i++) {
        const coef = res[i];
        if (coef !== 0) {
          for (let j = 0; j < gen.length; j++) res[i + j] ^= gfMul(gen[j], coef);
        }
      }
      return res.slice(data.length);
    }

    const bytes = new TextEncoder().encode(text.slice(0, 53));
    const totalData = 55, ecCount = 15, size = 29;
    const bits = [];
    const pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
    pushBits(0b0100, 4);
    pushBits(bytes.length, 8);
    for (const b of bytes) pushBits(b, 8);
    pushBits(0, Math.min(4, totalData * 8 - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);
    const codewords = new Uint8Array(totalData);
    for (let i = 0; i < bits.length / 8; i++) {
      let v = 0; for (let b = 0; b < 8; b++) v = (v << 1) | bits[i * 8 + b];
      codewords[i] = v;
    }
    for (let i = bits.length / 8, k = 0; i < totalData; i++, k++) codewords[i] = k % 2 === 0 ? 0xec : 0x11;
    const ec = rsEncode(codewords, ecCount);
    const allBits = [];
    for (const b of codewords) for (let i = 7; i >= 0; i--) allBits.push((b >> i) & 1);
    for (const b of ec) for (let i = 7; i >= 0; i--) allBits.push((b >> i) & 1);

    const mod = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
    const func = Array.from({ length: size }, () => new Uint8Array(size));
    function setFunc(r, c, v) { if (r >= 0 && r < size && c >= 0 && c < size) { mod[r][c] = v; func[r][c] = 1; } }
    function finder(r0, c0) {
      for (let r = -1; r <= 7; r++) for (let c = -1; c <= 7; c++) {
        const on = r >= 0 && r <= 6 && c >= 0 && c <= 6 && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
        setFunc(r0 + r, c0 + c, on ? 1 : 0);
      }
    }
    finder(0, 0); finder(0, size - 7); finder(size - 7, 0);
    for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) {
      setFunc(22 + r, 22 + c, (Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0)) ? 1 : 0);
    }
    for (let i = 8; i < size - 8; i++) { setFunc(6, i, i % 2 === 0 ? 1 : 0); setFunc(i, 6, i % 2 === 0 ? 1 : 0); }
    setFunc(size - 8, 8, 1);
    for (let i = 0; i < 9; i++) { if (i !== 6) { setFunc(8, i, 0); setFunc(i, 8, 0); } }
    for (let i = 0; i < 8; i++) { setFunc(8, size - 1 - i, 0); setFunc(size - 1 - i, 8, 0); }

    let bi = 0, up = true;
    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let i = 0; i < size; i++) {
        const r = up ? size - 1 - i : i;
        for (let dc = 0; dc < 2; dc++) {
          const c = col - dc;
          if (!func[r][c]) {
            const bit = bi < allBits.length ? allBits[bi++] : 0;
            const mask = (r + c) % 2 === 0 ? 1 : 0;
            mod[r][c] = bit ^ mask;
          }
        }
      }
      up = !up;
    }
    const fmt = 0x77c4;
    for (let i = 0; i < 15; i++) {
      const bit = (fmt >> i) & 1;
      if (i < 6) mod[i][8] = bit; else if (i < 8) mod[i + 1][8] = bit; else mod[size - 15 + i][8] = bit;
      if (i < 8) mod[8][size - 1 - i] = bit; else if (i < 9) mod[8][7] = bit; else mod[8][14 - i] = bit;
    }

    let rects = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (mod[r][c] === 1) rects += `<rect x="${c + 2}" y="${r + 2}" width="1" height="1"/>`;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size + 4} ${size + 4}" width="128" height="128" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#ffffff"/><g fill="#05070d">${rects}</g></svg>`;
  }

  // 3. Modal & Drawer Management
  const backdrops = {
    command: document.getElementById('commandBackdrop'),
    arenas: document.getElementById('arenasBackdrop'),
    briefing: document.getElementById('briefingBackdrop'),
    intel: document.getElementById('intelBackdrop'),
    desk: document.getElementById('deskBackdrop'),
    register: document.getElementById('registerBackdrop'),
    verify: document.getElementById('verifyBackdrop'),
  };

  let stopQrScanner = () => {};

  function closeAllModals() {
    stopQrScanner();
    Object.values(backdrops).forEach(b => {
      if (b) {
        b.hidden = true;
        b.style.display = '';
      }
    });
  }
  Object.values(backdrops).forEach(b => { if (b) b.hidden = true; }); document.body.style.overflow = '';
  function openModal(key) {
    Object.values(backdrops).forEach(b => { if (b) b.hidden = true; }); document.body.style.overflow = '';
    if (backdrops[key]) backdrops[key].hidden = false;
  }

  document.querySelectorAll('[data-close-modal]').forEach(btn => btn.addEventListener('click', closeAllModals));
  Object.values(backdrops).forEach(b => {
    if (!b) return;
    b.addEventListener('mousedown', e => { if (e.target === b) Object.values(backdrops).forEach(b => { if (b) b.hidden = true; }); document.body.style.overflow = ''; });
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') Object.values(backdrops).forEach(b => { if (b) b.hidden = true; }); document.body.style.overflow = ''; });

  // Command Chapters List
  const cmdChapters = document.getElementById('cmdChapters');
  if (window.__astral && cmdChapters) {
    window.__astral.chapters.forEach((name, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cmd-chap-btn';
      b.textContent = name;
      b.addEventListener('click', () => {
        Object.values(backdrops).forEach(b => { if (b) b.hidden = true; }); document.body.style.overflow = '';
        window.__astral.warpToChapter(idx);
      });
      cmdChapters.appendChild(b);
    });
  }

  // Arenas Render (Comet Chase & Galactic Goal)
  const arenaCards = document.getElementById('arenaCards');
  arenaCards.innerHTML = CATEGORIES.map(c => `
    <article class="arena-card">
      <div class="arena-media">
        <img src="${c.image}" alt="${c.title} - ${c.subtitle}" />
        <span class="arena-tag">${c.tag}</span>
        <span class="arena-no">${c.no}<span>/</span></span>
      </div>
      <div class="arena-body">
        <div class="arena-head">
          <div>
            <h3>${c.title}</h3>
            <p class="arena-subtitle">${c.subtitle}</p>
          </div>
          <div class="arena-fee"><strong>₹${c.fee}</strong><small>per member</small></div>
        </div>
        <div class="arena-prizes">
          ${c.prizes.map(p => `<div><small>${p.place}</small><strong>${p.amount}</strong></div>`).join('')}
        </div>
        <div class="arena-specs">
          ${c.specs.map(([k, v]) => `<div class="arena-spec"><span>${k}</span><strong>${v}</strong></div>`).join('')}
        </div>
        <ol class="arena-rules">
          ${c.rules.map((r, i) => `<li><span>R0${i + 1}</span>${r}</li>`).join('')}
        </ol>
        <div class="arena-card-actions">
          <button type="button" class="hud-btn-primary" data-reg-cat="${c.id}">${c.cta} </button>
          <a class="hud-btn-ghost" href="${c.id === 'robo_football' ? './assets/rulebook_2.pdf' : './assets/rulebook_1.pdf'}" target="_blank" rel="noopener noreferrer">Rulebook PDF </a>
        </div>
      </div>
    </article>
  `).join('');

  arenaCards.querySelectorAll('[data-reg-cat]').forEach(btn => {
    btn.addEventListener('click', () => openRegistration(btn.dataset.regCat));
  });

  // FAQ Render with Search & Expand/Collapse All
  const faqList = document.getElementById('faqList');
  const faqSearchInput = document.getElementById('faqSearchInput');
  const faqToggleAllBtn = document.getElementById('faqToggleAllBtn');
  let allExpanded = false;

  function renderFaqs(query = '') {
    const q = query.trim().toLowerCase();
    const filtered = FAQS.map((item, idx) => ({ ...item, idx }))
      .filter(item => !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q));

    if (!filtered.length) {
      faqList.innerHTML = `<div class="hud-card faq-empty">No matching questions for <strong>"${query}"</strong>. Check the <a href="./assets/guidelines.pdf" target="_blank" rel="noopener noreferrer">Schedule &amp; Guidelines PDF </a> or reach out via Contact.</div>`;
      return;
    }

    faqList.innerHTML = filtered.map((item, visibleIdx) => {
      const isOpen = allExpanded || Boolean(q) || visibleIdx === 0;
      const num = String(item.idx + 1).padStart(2, '0');
      return `
        <div class="faq-item ${isOpen ? 'open' : ''}">
          <button type="button" class="faq-q" aria-expanded="${isOpen}">
            <span class="faq-q-title"><span class="q-no">Q${num}</span><span>${item.q}</span></span>
            <span class="faq-icon" aria-hidden="true">${isOpen ? '−' : '+'}</span>
          </button>
          <div class="faq-a">${item.a}</div>
        </div>
      `;
    }).join('');

    faqList.querySelectorAll('.faq-q').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const open = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
        const icon = btn.querySelector('.faq-icon');
        if (icon) icon.textContent = open ? '−' : '+';
      });
    });
  }

  renderFaqs();
  if (faqSearchInput) {
    faqSearchInput.addEventListener('input', e => renderFaqs(e.target.value));
  }
  if (faqToggleAllBtn) {
    faqToggleAllBtn.addEventListener('click', () => {
      allExpanded = !allExpanded;
      faqToggleAllBtn.textContent = allExpanded ? 'Collapse All' : 'Expand All';
      renderFaqs(faqSearchInput ? faqSearchInput.value : '');
    });
  }

  // Contact Directory & Form
  const deskChannels = document.getElementById('deskChannels');
  deskChannels.innerHTML = CONTACT_DIRECTORY.map(grp => `
    <div class="hud-card desk-channel">
      <div>
        <span class="hud-no">${grp.group}</span>
        <div class="desk-dir-lines">
          ${grp.entries.map(p => `<div><strong>${p.name}</strong> - <a href="tel:${p.phone.replace(/\s+/g, '')}">${p.phone}</a></div>`).join('')}
          ${grp.email ? `<div>Email: <a href="mailto:${grp.email}">${grp.email}</a></div>` : ''}
        </div>
      </div>
      ${grp.email ? `<button type="button" class="hud-btn-ghost" data-copy="${grp.email}">Copy</button>` : ''}
    </div>
  `).join('');
  deskChannels.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(btn.dataset.copy); } catch {}
      window.__flash(`Copied ${btn.dataset.copy}`);
    });
  });

  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    if (!fd.get('name').trim() || !fd.get('email').trim() || !fd.get('message').trim()) {
      window.__flash('Fill in name, email, and message');
      return;
    }
    document.getElementById('contactStatus').textContent = 'LOGGED · RESPONSE WITHIN 24H';
    window.__flash('Message transmitted to Mission AIRA A27 desk');
    e.target.reset();
  });

  // 4. Multi-Step Team Registration & Digital QR Pass
  const EMPTY_REG = () => ({
    category: '',
    team_name: '',
    college: '',
    city: '',
    state: '',
    accommodation: '',
    lead_name: '',
    lead_email: '',
    lead_phone: '',
    lead_alt_phone: '',
    members: [{ name: '', contact: '' }, { name: '', contact: '' }],
    consent: false,
  });

  let regStep = 0;
  let regForm = EMPTY_REG();
  let regErrors = {};
  let regResult = null;

  const regBody = document.getElementById('regBody');
  const regFeeLabel = document.getElementById('regFeeLabel');
  const regBackBtn = document.getElementById('regBackBtn');
  const regNextBtn = document.getElementById('regNextBtn');
  const regFooter = document.getElementById('regFooter');
  const regModalTitle = document.getElementById('regModalTitle');

  const cleanPhone = (v = '') => v.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
  function validateReg(step) {
    const e = {};
    const f = regForm;
    const req = (k, label) => { if ((f[k] || '').trim().length < 2) e[k] = `${label} is required`; };
    if (step === 0) {
      if (!f.category) e.category = 'Choose an arena category';
      req('team_name', 'Team name');
      req('college', 'College name');
      req('city', 'City');
      req('state', 'State');
      if (!['yes', 'no'].includes(f.accommodation)) e.accommodation = 'Select Yes or No';
    }
    if (step === 1) {
      req('lead_name', 'Full name');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.lead_email.trim())) e.lead_email = 'Valid email required';
      if (!/^[6-9]\d{9}$/.test(cleanPhone(f.lead_phone))) e.lead_phone = 'Valid 10-digit mobile required';
      if (!/^[6-9]\d{9}$/.test(cleanPhone(f.lead_alt_phone))) e.lead_alt_phone = 'Valid 10-digit alternate required';
      else if (cleanPhone(f.lead_alt_phone) === cleanPhone(f.lead_phone)) e.lead_alt_phone = 'Must differ from primary phone';
      f.members.forEach((m, i) => {
        if (m.name.trim().length < 2) e[`m_${i}_name`] = 'Member name required';
        if (m.contact.trim().length < 3) e[`m_${i}_contact`] = 'Phone required';
      });
    }
    if (step === 2) {
      if (!f.consent) e.consent = 'Please accept the Schedule & Guidelines Declaration';
    }
    regErrors = e;
    return Object.keys(e).length === 0;
  }

  function renderRegistration() {
    document.querySelectorAll('.reg-step-tab').forEach((t, i) => {
      t.classList.toggle('active', !regResult && i === regStep);
      t.classList.toggle('done', !!regResult || i < regStep);
    });

    const cat = CATEGORIES.find(c => c.id === regForm.category);
    const count = 1 + regForm.members.length;
    const total = cat ? cat.fee * count : 0;
    regFeeLabel.textContent = cat ? `₹${total.toLocaleString('en-IN')} (${count} × ₹${cat.fee})` : '-';

    if (regResult) {
      regModalTitle.textContent = `CONFIRMED · ${regResult.team_name.toUpperCase()}`;
      regFooter.hidden = true;
      const qrSvg = generateQrSvg(`${location.origin}/?verify=${regResult.registration_id}`);
      regBody.innerHTML = `
        <div class="pass-card">
          <div class="pass-top">
            <div>
              <span class="hud-kicker">OFFICIAL DIGITAL ENTRY PASS</span>
              <div class="pass-id">${regResult.registration_id}</div>
              <p class="hud-muted">${regResult.category_name} · Jan 23, 2027 · 07:30 AM Check-In</p>
            </div>
            <div class="pass-qr-wrap" aria-label="Registration QR Code">${qrSvg}</div>
          </div>
          <div class="pass-grid">
            <div><span>Team Name</span><strong>${regResult.team_name}</strong></div>
            <div><span>College</span><strong>${regResult.college}, ${regResult.city}</strong></div>
            <div><span>Team Lead</span><strong>${regResult.lead_name} (${regResult.lead_phone})</strong></div>
            <div><span>Entry Fee</span><strong>₹${regResult.fee.toLocaleString('en-IN')} · Confirmed</strong></div>
            <div><span>Squad (${1 + regResult.members.length})</span><strong>${[regResult.lead_name, ...regResult.members.map(m => m.name)].join(', ')}</strong></div>
            <div><span>Accommodation</span><strong>${regResult.accommodation === 'yes' ? 'Yes (₹250/day incl. meals)' : 'No'}</strong></div>
          </div>
          <div class="briefing-actions">
            <button type="button" class="hud-btn-primary" id="copyPassIdBtn">Copy Team ID</button>
            <button type="button" class="hud-btn-ghost" id="downloadPassBtn">Download Pass</button>
            <button type="button" class="hud-btn-ghost" id="donePassBtn">Done</button>
          </div>
        </div>
      `;
      document.getElementById('copyPassIdBtn').addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(regResult.registration_id); } catch {}
        window.__flash(`Copied ${regResult.registration_id}`);
      });
      document.getElementById('downloadPassBtn').addEventListener('click', () => {
        const escPdf = (s) => String(s ?? '')
          .replace(/[^\x20-\x7E]/g, (ch) => ch === '\u20B9' ? 'Rs. ' : ch === '\u2013' || ch === '\u2014' ? '-' : ch === '\u00B7' ? '|' : ' ')
          .replace(/\\/g, '\\\\')
          .replace(/\(/g, '\\(')
          .replace(/\)/g, '\\)');
        const trunc = (s, n) => { const str = String(s ?? ''); return str.length > n ? str.slice(0, n - 3) + '...' : str; };

        const W = 612, H = 380;
        const ops = [];
        const txt = (font, size, r, g, b, x, y, str) => {
          ops.push(`BT ${font} ${size} Tf ${r} ${g} ${b} rg ${x} ${y} Td (${escPdf(str)}) Tj ET`);
        };
        const rect = (r, g, b, x, y, w, h) => {
          ops.push(`${r} ${g} ${b} rg ${x} ${y} ${w} ${h} re f`);
        };
        const strokeRect = (r, g, b, lw, x, y, w, h) => {
          ops.push(`${r} ${g} ${b} RG ${lw} w ${x} ${y} ${w} ${h} re S`);
        };

        // 1. Deep-space cosmic background & subtle starfield
        rect('0.020', '0.035', '0.078', 0, 0, W, H);
        rect('0.035', '0.062', '0.135', 18, 18, W - 36, H - 36);
        const stars = [
          [42,330,1.4],[118,342,1.0],[245,325,1.2],[390,338,1.5],[510,328,1.0],[568,310,1.3],
          [34,210,1.1],[415,245,1.2],[575,180,1.4],[48,95,1.3],[295,62,1.0],[558,72,1.2],
          [175,295,0.9],[335,288,1.1],[445,120,1.0],[95,155,0.9],[530,245,1.1]
        ];
        for (const [sx, sy, sr] of stars) rect('0.75', '0.90', '1.00', sx, sy, sr, sr);

        // 2. Cosmic cyan outer frame & HUD corner brackets
        strokeRect('0.220', '0.741', '0.973', 1.2, 18, 18, W - 36, H - 36);
        strokeRect('0.140', '0.320', '0.520', 0.6, 23, 23, W - 46, H - 46);
        ops.push('0.220 0.741 0.973 RG 2.2 w');
        ops.push('18 344 m 18 362 l 36 362 l S');
        ops.push('576 362 m 594 362 l 594 344 l S');
        ops.push('18 36 m 18 18 l 36 18 l S');
        ops.push('576 18 m 594 18 l 594 36 l S');

        // 3. Top header band & Confirmed pill
        rect('0.055', '0.098', '0.205', 24, 304, W - 48, 52);
        ops.push('0.220 0.741 0.973 RG 0.8 w 24 304 m 588 304 l S');
        txt('/F2', 13, '0.957', '0.957', '0.961', 36, 334, 'MISSION AIRA A27  //  OFFICIAL ENTRY PASS');
        txt('/F1', 8.5, '0.560', '0.780', '0.950', 36, 316, 'ADITYA ROBOVERSE 2K27  |  JAN 23, 2027  |  ADITYA DEGREE COLLEGE, KAKINADA');

        rect('0.060', '0.260', '0.210', 488, 318, 86, 22);
        strokeRect('0.200', '0.820', '0.600', 0.9, 488, 318, 86, 22);
        txt('/F2', 8.5, '0.450', '0.960', '0.720', 503, 326, 'CONFIRMED');

        // 4. Hero Team ID & Category
        txt('/F1', 8, '0.480', '0.640', '0.820', 36, 284, 'SQUAD PASS IDENTIFIER');
        txt('/F2', 28, '0.220', '0.741', '0.973', 36, 253, regResult.registration_id);
        txt('/F2', 11, '0.957', '0.957', '0.961', 36, 234, trunc(regResult.category_name, 46));
        txt('/F1', 8.5, '0.680', '0.740', '0.840', 36, 219, 'REPORTING & CHECK-IN: 07:30 AM SHARP  |  SAFETY INSPECTION MANDATORY');

        // 5. Render Vector QR Code inside a clean white card on the right
        const qrBoxX = 468, qrBoxY = 192, qrBoxSize = 102;
        rect('0.980', '0.985', '0.995', qrBoxX, qrBoxY, qrBoxSize, qrBoxSize);
        strokeRect('0.220', '0.741', '0.973', 1.2, qrBoxX, qrBoxY, qrBoxSize, qrBoxSize);
        try {
          const tmp = document.createElement('div');
          tmp.innerHTML = generateQrSvg(`${location.origin}/?verify=${regResult.registration_id}`);
          const svg = tmp.querySelector('svg');
          const vb = (svg?.getAttribute('viewBox') || '0 0 29 29').split(/\s+/).map(Number);
          const vbW = vb[2] || 29, vbH = vb[3] || 29;
          const pad = 7, inner = qrBoxSize - pad * 2;
          const sx = inner / vbW, sy = inner / vbH;
          ops.push('0.030 0.050 0.110 rg');
          svg?.querySelectorAll('rect').forEach(rEl => {
            const fill = (rEl.getAttribute('fill') || '').toLowerCase();
            if (fill === '#fff' || fill === '#ffffff' || fill === 'white' || fill === 'none') return;
            const rx = parseFloat(rEl.getAttribute('x') || '0');
            const ry = parseFloat(rEl.getAttribute('y') || '0');
            const rw = parseFloat(rEl.getAttribute('width') || '0');
            const rh = parseFloat(rEl.getAttribute('height') || '0');
            if (rw > 0 && rh > 0 && rw < vbW * 0.9) {
              const px = (qrBoxX + pad + rx * sx).toFixed(2);
              const py = (qrBoxY + qrBoxSize - pad - (ry + rh) * sy).toFixed(2);
              ops.push(`${px} ${py} ${(rw * sx).toFixed(2)} ${(rh * sy).toFixed(2)} re f`);
            }
          });
        } catch {}
        txt('/F1', 7.2, '0.560', '0.780', '0.950', 485, 181, 'GATE SCAN CODE');

        // 6. Divider line before metadata grid
        ops.push('0.220 0.741 0.973 RG 0.5 w 36 172 m 576 172 l S');

        // 7. Two-column metadata cards
        const squadNames = [regResult.lead_name, ...(regResult.members || []).map(m => m.name)].filter(Boolean).join(', ');
        const feeText = `Rs. ${Number(regResult.fee || 0).toLocaleString('en-IN')} (${1 + (regResult.members || []).length} x Rs. 800)`;
        const accomText = regResult.accommodation === 'yes' ? 'Yes (Rs. 250/day incl. meals)' : 'No';

        const field = (x, y, label, val, maxLen = 36) => {
          txt('/F1', 7.5, '0.480', '0.640', '0.820', x, y, label);
          txt('/F2', 10, '0.957', '0.957', '0.961', x, y - 13, trunc(val, maxLen));
        };

        field(36,  154, 'TEAM NAME', regResult.team_name, 32);
        field(305, 154, 'INSTITUTION & CITY', `${regResult.college}, ${regResult.city}`, 36);
        field(36,  120, 'TEAM LEAD & CONTACT', `${regResult.lead_name} (${regResult.lead_phone})`, 34);
        field(305, 120, 'ENTRY FEE STATUS', feeText, 36);
        field(36,  86,  `SQUAD ROSTER (${1 + (regResult.members || []).length} MEMBERS)`, squadNames, 38);
        field(305, 86,  'ACCOMMODATION', accomText, 36);

        // 8. Perforated boarding-pass footer strip
        ops.push('0.220 0.741 0.973 RG 0.8 w [3 3] 0 d 24 54 m 588 54 l S [] 0 d');
        txt('/F1', 8, '0.780', '0.860', '0.960', 36, 36, 'Present this pass (soft copy or hard copy accepted) & valid physical College ID cards at check-in.');
        txt('/F2', 8, '0.220', '0.741', '0.973', 462, 36, 'ADITYA ROBOVERSE // A27');

        const contentStream = ops.join('\n');
        const objs = [
          '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
          '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
          `3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >> endobj`,
          `4 0 obj << /Length ${contentStream.length} >> stream\n${contentStream}\nendstream endobj`,
          '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
          '6 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj'
        ];

        let pdf = '%PDF-1.4\n';
        const offsets = [0];
        for (const obj of objs) {
          offsets.push(pdf.length);
          pdf += obj + '\n';
        }
        const xrefStart = pdf.length;
        pdf += `xref\n0 ${objs.length + 1}\n`;
        pdf += '0000000000 65535 f \n';
        for (let i = 1; i <= objs.length; i++) {
          pdf += `${String(offsets[i]).padStart(10, '0')} 0000 n \n`;
        }
        pdf += `trailer << /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

        const blob = new Blob([pdf], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${regResult.registration_id}-Mission-AIRA-A27-Pass.pdf`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        window.__flash(`Downloading ${link.download}`);
      });
      document.getElementById('donePassBtn').addEventListener('click', closeAllModals);
      return;
    }

    regModalTitle.textContent = 'REGISTER YOUR SQUAD';
    regFooter.hidden = false;
    regBackBtn.hidden = regStep === 0;
    regNextBtn.textContent = regStep < 2 ? 'Next ' : 'Confirm & Issue Pass ';
    regNextBtn.disabled = (regStep === 2 && !regForm.consent);

    if (regStep === 0) {
      regBody.innerHTML = `
        <div class="reg-form-stack">
          <div>
            <span class="hud-sublabel">SELECT ARENA CATEGORY</span>
            <div class="reg-cat-grid">
              ${CATEGORIES.map(c => `
                <button type="button" class="reg-cat-btn ${regForm.category === c.id ? 'active' : ''}" data-pick-cat="${c.id}">
                  <span>${c.no} /</span><strong>${c.title}</strong><small class="reg-cat-sub">${c.subtitle}</small><b>₹${c.fee} / member</b>
                </button>`).join('')}
            </div>
            <div class="reg-err">${regErrors.category || ''}</div>
          </div>
          <div class="form-row-2">
            <label class="reg-field">Team Name *<input data-reg="team_name" value="${regForm.team_name}" placeholder="e.g. Circuit Breakers" /><span class="reg-err">${regErrors.team_name || ''}</span></label>
            <label class="reg-field">College Name *<input data-reg="college" value="${regForm.college}" placeholder="Full college name" /><span class="reg-err">${regErrors.college || ''}</span></label>
          </div>
          <div class="form-row-2">
            <label class="reg-field">City *<input data-reg="city" value="${regForm.city}" placeholder="Kakinada" /><span class="reg-err">${regErrors.city || ''}</span></label>
            <label class="reg-field">State *<input data-reg="state" value="${regForm.state}" placeholder="Andhra Pradesh" /><span class="reg-err">${regErrors.state || ''}</span></label>
          </div>
          <div>
            <span class="hud-sublabel">ACCOMMODATION (₹250 / PERSON INCL. MEALS ON ARRIVAL)</span>
            <div class="reg-cat-grid">
              <button type="button" class="reg-cat-btn ${regForm.accommodation === 'yes' ? 'active' : ''}" data-pick-acc="yes"><strong>Yes, required</strong><span>Payable at hospitality desk</span></button>
              <button type="button" class="reg-cat-btn ${regForm.accommodation === 'no' ? 'active' : ''}" data-pick-acc="no"><strong>No, not needed</strong><span>Local / self-arranged</span></button>
            </div>
            <div class="reg-err">${regErrors.accommodation || ''}</div>
          </div>
        </div>`;
      regBody.querySelectorAll('[data-pick-cat]').forEach(b => b.addEventListener('click', () => { regForm.category = b.dataset.pickCat; regErrors.category = ''; renderRegistration(); }));
      regBody.querySelectorAll('[data-pick-acc]').forEach(b => b.addEventListener('click', () => { regForm.accommodation = b.dataset.pickAcc; regErrors.accommodation = ''; renderRegistration(); }));
      regBody.querySelectorAll('[data-reg]').forEach(inp => inp.addEventListener('input', e => { regForm[e.target.dataset.reg] = e.target.value; }));
    } else if (regStep === 1) {
      regBody.innerHTML = `
        <div class="reg-form-stack">
          <div class="form-row-2">
            <label class="reg-field">Team Lead Name *<input data-reg="lead_name" value="${regForm.lead_name}" placeholder="Lead full name" /><span class="reg-err">${regErrors.lead_name || ''}</span></label>
            <label class="reg-field">Lead Email *<input data-reg="lead_email" type="email" value="${regForm.lead_email}" placeholder="lead@college.edu" /><span class="reg-err">${regErrors.lead_email || ''}</span></label>
          </div>
          <div class="form-row-2">
            <label class="reg-field">Primary Phone *<input data-reg="lead_phone" value="${regForm.lead_phone}" placeholder="10-digit mobile" /><span class="reg-err">${regErrors.lead_phone || ''}</span></label>
            <label class="reg-field">Alternate Phone *<input data-reg="lead_alt_phone" value="${regForm.lead_alt_phone}" placeholder="10-digit mobile" /><span class="reg-err">${regErrors.lead_alt_phone || ''}</span></label>
          </div>
          <div>
            <div class="desk-form-foot" style="margin-bottom:10px">
              <span class="hud-sublabel" style="margin:0">SQUAD MEMBERS (${1 + regForm.members.length}/4 TOTAL)</span>
              ${regForm.members.length < 3 ? `<button type="button" class="hud-btn-ghost" id="addMemberBtn">+ Add 4th Member</button>` : ''}
            </div>
            <div class="reg-form-stack">
              ${regForm.members.map((m, i) => `
                <div class="reg-member-row">
                  <label class="reg-field">Member ${i + 2} Name<input data-m="${i}" data-mk="name" value="${m.name}" placeholder="Full name" /><span class="reg-err">${regErrors[`m_${i}_name`] || ''}</span></label>
                  <label class="reg-field">Phone<input data-m="${i}" data-mk="contact" value="${m.contact}" placeholder="Mobile" /><span class="reg-err">${regErrors[`m_${i}_contact`] || ''}</span></label>
                  ${i >= 2 ? `<button type="button" class="hud-close" data-rm-m="${i}" aria-label="Remove member">×</button>` : '<span></span>'}
                </div>`).join('')}
            </div>
          </div>
        </div>`;
      regBody.querySelectorAll('[data-reg]').forEach(inp => inp.addEventListener('input', e => { regForm[e.target.dataset.reg] = e.target.value; }));
      regBody.querySelectorAll('[data-m]').forEach(inp => inp.addEventListener('input', e => { regForm.members[+e.target.dataset.m][e.target.dataset.mk] = e.target.value; }));
      const addBtn = document.getElementById('addMemberBtn');
      if (addBtn) addBtn.addEventListener('click', () => { regForm.members.push({ name: '', contact: '' }); renderRegistration(); });
      regBody.querySelectorAll('[data-rm-m]').forEach(b => b.addEventListener('click', () => { regForm.members.splice(+b.dataset.rmM, 1); renderRegistration(); }));
    } else {
      regBody.innerHTML = `
        <div class="reg-form-stack">
          <div class="hud-card">
            <span class="hud-no">ENTRY SUMMARY</span>
            <h3 style="margin:6px 0 4px;font-family:Unbounded,sans-serif">${cat ? `${cat.title} (${cat.subtitle})` : ''} · ${regForm.team_name}</h3>
            <p class="hud-muted">${count} Squad Members × ₹${cat?.fee} = <strong style="color:#38bdf8">₹${total.toLocaleString('en-IN')}</strong> · ${regForm.college}</p>
          </div>
          <div class="hud-card">
            <span class="hud-no">DECLARATION &amp; TERMS</span>
            <p class="hud-muted" style="margin:8px 0">All squad members must carry valid physical college ID cards at Aditya Degree College, Kakinada on Jan 23, 2027 (07:30 AM check-in). Robots must pass safety inspection.</p>
            <a href="./assets/guidelines.pdf" target="_blank" rel="noopener noreferrer" class="hud-btn-ghost" style="margin:6px 0 14px;display:inline-flex">Read Schedule &amp; Guidelines PDF </a>
            <label style="display:flex;gap:10px;align-items:flex-start;cursor:pointer;font-size:13px">
              <input type="checkbox" id="regConsentCheck" ${regForm.consent ? 'checked' : ''} style="margin-top:3px;accent-color:#38bdf8" />
              <span>I declare all team details are accurate and our squad agrees to abide by the MISSION AIRA A27 Schedule &amp; Guidelines.</span>
            </label>
            <div class="reg-err">${regErrors.consent || ''}</div>
          </div>
        </div>`;
      const consentEl = document.getElementById('regConsentCheck');
      consentEl.addEventListener('change', e => {
        regForm.consent = e.target.checked;
        if (regForm.consent) {
          regErrors.consent = '';
          const errEl = consentEl.closest('.hud-card')?.querySelector('.reg-err');
          if (errEl) errEl.textContent = '';
        }
        regNextBtn.disabled = !regForm.consent;
      });
    }
  }

  regBackBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (regStep > 0) {
      regStep--;
      regErrors = {};
      renderRegistration();
      if (regBody) regBody.scrollTop = 0;
    }
  });
  regNextBtn.addEventListener('click', async () => {
    if (!REGISTRATION_OPEN) { window.__flash('Registrations are currently closed'); return; }
    if (!validateReg(regStep)) { renderRegistration(); window.__flash('Please complete highlighted fields'); return; }
    if (regStep < 2) { regStep++; renderRegistration(); return; }
    const cat = CATEGORIES.find(c => c.id === regForm.category);
    const payload = {
      ...regForm,
      lead_phone: (regForm.lead_phone || '').replace(/\D/g, '').slice(-10),
      lead_alt_phone: (regForm.lead_alt_phone || '').replace(/\D/g, '').slice(-10),
      members: regForm.members.map(m => ({
        name: (m.name || '').trim(),
        contact: (m.contact || '').replace(/\D/g, '').slice(-10),
      })),
    };
    const base = BACKEND_URL.replace(/\/+$/, '');
    if (!base || base.includes('YOUR-BACKEND-URL')) {
      window.__flash('Set BACKEND_URL in experience.js before processing payments');
      return;
    }
    regNextBtn.disabled = true;
    try {
      const orderRes = await fetch(`${base}/api/payments/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok) throw new Error(orderData.detail || 'Could not create Razorpay order');
      if (typeof window.Razorpay !== 'function') throw new Error('Razorpay Checkout SDK not loaded');

      const rzp = new window.Razorpay({
        key: orderData.key_id,
        amount: orderData.amount,
        currency: orderData.currency || 'INR',
        name: 'MISSION AIRA A27',
        description: `${cat?.title || payload.category} - ${payload.team_name}`,
        order_id: orderData.order_id,
        prefill: { name: payload.lead_name, email: payload.lead_email, contact: payload.lead_phone },
        handler: async (rzpResp) => {
          try {
            const verRes = await fetch(`${base}/api/payments/verify`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                ...payload,
                frontend_origin: location.origin,
                razorpay_order_id: rzpResp.razorpay_order_id,
                razorpay_payment_id: rzpResp.razorpay_payment_id,
                razorpay_signature: rzpResp.razorpay_signature,
              }),
            });
            const verData = await verRes.json();
            if (!verRes.ok) throw new Error(verData.detail || 'Payment verification failed');
            regResult = verData;
            try {
              const ex = JSON.parse(localStorage.getItem('aira27_registrations') || '[]');
              localStorage.setItem('aira27_registrations', JSON.stringify([...ex, verData]));
            } catch {}
            renderRegistration();
          } catch (err) {
            window.__flash(err.message || 'Verification error');
            regNextBtn.disabled = !regForm.consent;
          }
        },
        modal: { ondismiss: () => { regNextBtn.disabled = !regForm.consent; } },
      });
      rzp.open();
    } catch (err) {
      window.__flash(err.message || 'Payment initiation failed');
      regNextBtn.disabled = !regForm.consent;
    }
  });

  function openRegistration(catId = '') {
    regResult = null;
    regStep = 0;
    regErrors = {};
    if (catId) regForm.category = catId;
    openModal('register');
    renderRegistration();
  }

  const openRegisterModal = openRegistration;

  // 5. Pass Verification Lookup
  const verifyResult = document.getElementById('verifyResult');
  async function lookupPass(rawId) {
    const id = rawId.trim().toUpperCase();
    const base = BACKEND_URL.replace(/\/+$/, '');
    if (base && !base.includes('YOUR-BACKEND-URL')) {
      try {
        const res = await fetch(`${base}/api/registrations/verify/${encodeURIComponent(id)}`);
        if (res.ok) {
          const found = await res.json();
          if (found) {
            verifyResult.innerHTML = `<div class="hud-card"><span class="hud-no" style="color:#38bdf8">VERIFIED · ${found.registration_id || id}</span><h3>${found.team_name || ''}</h3><p class="hud-muted">Arena: ${found.category_name || ''} · Lead: ${found.lead_name || ''} · Payment: ${found.razorpay_payment_id || ''}</p></div>`;
            return;
          }
        }
      } catch {}
    }
    let list = [];
    try { list = JSON.parse(localStorage.getItem('aira27_registrations') || '[]'); } catch {}
    const found = list.find(r => (r.registration_id || '').toUpperCase() === id);
    if (!found) {
      verifyResult.innerHTML = `<div class="hud-card"><span class="hud-no" style="color:#ff7b7b">NOT FOUND</span><p class="hud-muted">No local registration found for <strong>${id}</strong>. Register a squad first or verify against the live backend server.</p></div>`;
      return;
    }
    verifyResult.innerHTML = `
      <div class="pass-card">
        <span class="hud-kicker">VERIFIED OFFICIAL ENTRY</span>
        <div class="pass-id">${found.registration_id}</div>
        <div class="pass-grid">
          <div><span>Team Name</span><strong>${found.team_name}</strong></div>
          <div><span>Arena</span><strong>${found.category_name}</strong></div>
          <div><span>College</span><strong>${found.college}, ${found.city}</strong></div>
          <div><span>Squad</span><strong>${[found.lead_name, ...found.members.map(m => m.name)].join(', ')}</strong></div>
        </div>
      </div>`;
  }
  document.getElementById('verifyForm').addEventListener('submit', e => {
    e.preventDefault();
    lookupPass(document.getElementById('verifyInput').value);
  });

  // QR Camera Scanner (when BarcodeDetector & camera are available)
  const scanQrBtn = document.getElementById('scanQrBtn');
  const stopQrBtn = document.getElementById('stopQrBtn');
  const qrScanBox = document.getElementById('qrScanBox');
  const qrVideo = document.getElementById('qrVideo');
  const qrScanStatus = document.getElementById('qrScanStatus');
  let qrStream = null, qrTimer = 0;

  stopQrScanner = () => {
    if (qrTimer) { cancelAnimationFrame(qrTimer); qrTimer = 0; }
    if (qrStream) { qrStream.getTracks().forEach(t => t.stop()); qrStream = null; }
    if (qrVideo) qrVideo.srcObject = null;
    if (qrScanBox) qrScanBox.hidden = true;
  };

  if (stopQrBtn) stopQrBtn.addEventListener('click', stopQrScanner);
  if (scanQrBtn) {
    scanQrBtn.addEventListener('click', async () => {
      if (!('BarcodeDetector' in window) || !navigator.mediaDevices?.getUserMedia) {
        window.__flash('Live QR camera unavailable here - enter Team ID or scan with phone camera');
        return;
      }
      try {
        qrStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        qrVideo.srcObject = qrStream;
        await qrVideo.play();
        qrScanBox.hidden = false;
        qrScanStatus.textContent = 'Scanning for MISSION AIRA A27 QR Pass…';
        const detector = new window.BarcodeDetector({ formats: ['qr_code'] });
        const scanTick = async () => {
          if (!qrStream) return;
          try {
            const codes = await detector.detect(qrVideo);
            if (codes.length && codes[0].rawValue) {
              const raw = codes[0].rawValue;
              const match = raw.match(/(?:verify=)?((?:A27|ARV27)-\d+)/i);
              const extracted = match ? match[1].toUpperCase() : raw.trim().toUpperCase();
              document.getElementById('verifyInput').value = extracted;
              stopQrScanner();
              lookupPass(extracted);
              return;
            }
          } catch {}
          qrTimer = requestAnimationFrame(scanTick);
        };
        qrTimer = requestAnimationFrame(scanTick);
      } catch {
        stopQrScanner();
        window.__flash('Camera permission denied - enter Team ID manually');
      }
    });
  }

  // Global Action Dispatcher (Nav, Orbs, Story Pills, Menu)
  window.__missionAction = (action, arg) => {
    if (action === 'arenas') { Object.values(backdrops).forEach(b => { if (b) b.hidden = true; }); document.body.style.overflow = ''; window.__astral?.warpToChapter(1); }
    else if (action === 'about') { Object.values(backdrops).forEach(b => { if (b) b.hidden = true; }); document.body.style.overflow = ''; window.__astral?.warpToChapter(3); }
    else if (action === 'briefing') openModal('briefing');
    else if (action === 'intel') openModal('intel');
    else if (action === 'desk') { Object.values(backdrops).forEach(b => { if (b) b.hidden = true; }); document.body.style.overflow = ''; window.__astral?.warpToChapter(5); }
    else if (action === 'verify') { openModal('verify'); }
    else if (action === 'register') { if (!REGISTRATION_OPEN) { window.__showOrbitHoldNote?.(); return; } openRegisterModal(arg); }
  };


  let orbitHoldTimer = null;
  const ORBIT_HOLD_MSG = "We know you're excited- the registration gateway hasn't reached orbit yet. Hold your veins!";

  const hideHoldPopup = () => {
    if (orbitHoldTimer) {
      clearTimeout(orbitHoldTimer);
      orbitHoldTimer = null;
    }
    const toast = document.getElementById('orbitHoldToast');
    if (toast) {
      toast.hidden = true;
      toast.style.setProperty('display', 'none', 'important');
    }
  };

  const ensureHoldToast = () => {
    let toast = document.getElementById('orbitHoldToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'orbitHoldToast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.style.cssText = [
        'position:fixed',
        'left:50%',
        'bottom:32px',
        'transform:translateX(-50%)',
        'z-index:9999',
        'max-width:min(90vw,540px)',
        'padding:14px 18px',
        'border-radius:16px',
        'background:rgba(7,10,22,0.72)',
        'border:1px solid rgba(56,189,248,0.28)',
        '-webkit-backdrop-filter:blur(8px)',
        'backdrop-filter:blur(8px)',
        'color:rgba(244,239,233,0.92)',
        'font-family:"JetBrains Mono",ui-monospace,monospace',
        'font-size:11.5px',
        'font-weight:500',
        'letter-spacing:0.06em',
        'line-height:1.55',
        'text-align:center',
        'box-shadow:inset 0 1px 0 rgba(255,255,255,0.06),0 12px 30px rgba(3,5,12,0.45)',
        'pointer-events:none'
      ].join(';');
      document.body.appendChild(toast);
    }
    toast.textContent = ORBIT_HOLD_MSG;
    toast.hidden = false;
    toast.style.setProperty('display', 'block', 'important');
    return toast;
  };

  window.__syncOrbitHoldByChapter = () => {
    hideHoldPopup();
  };

  window.__showOrbitHoldNote = () => {
    hideHoldPopup();
    ensureHoldToast();
    orbitHoldTimer = setTimeout(() => {
      hideHoldPopup();
    }, 6900);
  };

  hideHoldPopup();
  document.getElementById('headerRegisterBtn')?.addEventListener('click', () => {
    window.__missionAction('register');
  });

  document.querySelectorAll('[data-action]').forEach(el => {
    el.addEventListener('click', () => window.__missionAction(el.dataset.action));
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); window.__missionAction(el.dataset.action); }
    });
  });
  window.__syncRegistrationButtons = function syncRegistrationButtons() {
    const btns = [
      document.getElementById('headerRegisterBtn'),
      ...document.querySelectorAll('button[data-action="register"]'),
      ...document.querySelectorAll('[data-reg-cta]'),
    ].filter(Boolean);
    btns.forEach(el => {
      el.disabled = false;
      el.setAttribute('aria-disabled', String(!REGISTRATION_OPEN));
      el.classList.toggle('reg-frozen', !REGISTRATION_OPEN);
      el.title = REGISTRATION_OPEN ? '' : 'Registrations are currently closed';
    });
  };
  window.__syncRegistrationButtons();
  window.__setRegistrationOpen = open => {
    REGISTRATION_OPEN = Boolean(open);
    try { localStorage.setItem('mission_aira_reg_open', String(REGISTRATION_OPEN)); } catch (_) {}
    window.__syncRegistrationButtons();
    return REGISTRATION_OPEN;
  };
  document.getElementById('menuBtn')?.addEventListener('click', () => openModal('command'));
  document.getElementById('mobileIndexBtn').addEventListener('click', () => openModal('command'));

  // Support ?verify=A27-XXXX deep link from scanned QR code
  const qVerify = new URLSearchParams(location.search).get('verify');
  if (qVerify) {
    document.getElementById('verifyInput').value = qVerify;
    openModal('verify');
    lookupPass(qVerify);
  }
})();

(() => {
  const sync = () => document.documentElement.toggleAttribute('data-page-hidden', document.hidden);
  document.addEventListener('visibilitychange', sync);
  sync();
})();






