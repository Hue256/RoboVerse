# MISSION AIRA A27 — Aditya RoboVerse

Official event web portal for **MISSION AIRA A27** by **Aditya RoboVerse** (Department of Artificial Intelligence, Aditya University), scheduled for **January 23, 2027**.

Live Portal: **[mission-aira-a27.vercel.app](https://mission-aira-a27.vercel.app/)**

---

## Overview

MISSION AIRA A27 is an interactive, cosmic-themed static event portal featuring chapter-based navigation, event schedules, downloadable rulebooks and guidelines, and cosmic-glass UI modals.

### Key Features
* **Interactive Chapter Navigation:** Smooth section transitions with top telemetry indicators and responsive chapter panels.
* **Event Documentation:** Direct access to the official **Rulebook** (`assets/rulebook.pdf`) and **Schedule & Guidelines** (`assets/guidelines.pdf`).
* **Responsive Cosmic-Glass UI:** Optimized across desktop and mobile viewports with custom typography (`GEAR8.ttf`) and dark-space styling.
* **Registration Status:** Registration triggers are currently held in a frozen state (`Orbit Hold`) ahead of the event.

---

## Project Structure

```text
├── index.html              # Main entry point and modal markup
├── experience.js           # Chapter navigation, telemetry, and modal interactions
├── styles.css              # Cosmic-glass styling and responsive layout rules
├── assets/
│   ├── aditya-logo.jpg     # Aditya institutional branding
│   ├── ai-dept-logo.png    # Department of AI emblem
│   ├── favicon.svg         # Browser tab icon
│   ├── GEAR8.ttf           # Custom display typeface
│   ├── guidelines.pdf      # Official schedule and event guidelines
│   └── rulebook.pdf        # Event rules and regulations
└── README.md               # Project documentation
```

---

## Local Development

Because this is a zero-build static web application, no bundler or package installation is required.

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Hue256/RoboVerse.git](https://github.com/Hue256/RoboVerse.git)
   cd RoboVerse
   ```

2. **Run locally:**
   Open `index.html` directly in your browser, or serve the directory with any lightweight local HTTP server:
   ```bash
   # Using Python
   python -m http.server 5500

   # Or using VS Code Live Server
   # Right-click index.html -> "Open with Live Server"
   ```
   Then visit `http://localhost:5500`.

---

## Deployment

Production deployments are automatically handled by **Vercel** from the `main` branch whenever changes are pushed to `origin/main`.
