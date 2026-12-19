# Cyber Shield (Cyber Kavach) — Your Digital Safety Companion

Cyber Shield is a full-stack cybersecurity awareness and digital safety platform built with **React + Vite + TypeScript + Tailwind CSS**, an **Express (`server.ts`)** backend, **Firebase Firestore & Google Auth**, and **server-side Gemini AI (`@google/genai`)**. When Telugu (`తెలుగు`) or Hindi (`हिन्दी`) is selected, the brand name automatically switches to **Cyber Kavach**.

## Features & Modules
1. **Home Dashboard** — Personalized greeting, honest action-driven safety readiness gauge, quick-access tool cards, daily tip, interactive awareness checklist, recent scans, and service notices.
2. **Phishing & Scam Link Detector** — SSRF-safe backend URL analyzer (`POST /api/scan-url`) checking lookalike domains, punycode, shortened links, subdomains, suspicious TLDs, keywords, and TLS certificate metadata. Supports **Google Safe Browsing v4** when `GOOGLE_SAFE_BROWSING_API_KEY` is configured and clearly labels heuristic-only assessments when it is not.
3. **Spam & Fraud Call Awareness** — International E.164 phone validator, community report lookup, and verified-user report submission (no reporter PII stored). Clearly explains that live incoming-call ID requires a mobile app.
4. **Password Safety Center** — 100% browser-local password strength checker (never transmitted or stored) and CSPRNG password generator using `crypto.getRandomValues`.
5. **Digital Privacy Center** — 10 practical privacy guides plus an interactive checkup checklist synced with your profile.
6. **Cyber Academy** — 9 beginner-friendly modules with lessons, multiple-choice quizzes, instant explanations, progress tracking, and achievement badges.
7. **AI Security Assistant** — Server-side Gemini (`gemini-helium`) chatbot (`POST /api/chat`) supporting English, Telugu, and Hindi with honest setup messaging if `GEMINI_API_KEY` is unset.
8. **Cyber Incident Assistant** — Guided playbooks for 8 incident types, private draft manager, sensitive-data warnings, and official Indian reporting links (**Helpline 1930**, `https://cybercrime.gov.in/`).
9. **Scan History** — Searchable, risk-filterable URL scan log synced with Firestore when signed in.
10. **Settings** — Dark/light Cyber Neon theme toggle, English/Telugu/Hindi switcher, alert toggle, profile preferences, and backend readiness indicators.

## Environment Variables (`.env.example`)
- `GEMINI_API_KEY` — Required for the server-side AI Security Assistant (`Settings > Secrets`).
- `GOOGLE_SAFE_BROWSING_API_KEY` — Optional server-side Google Safe Browsing v4 key.
- `APP_URL` — Public application origin for CORS allowlisting.
- `ALLOWED_ORIGINS` — Optional comma-separated extra allowed origins.

## API Endpoints
- `GET /api/health` — Returns boolean readiness flags (`geminiConfigured`, `safeBrowsingConfigured`). Never leaks secret values.
- `POST /api/scan-url` — `{ url: string }` -> SSRF-checked URL heuristic analysis + optional Google Safe Browsing + TLS metadata check.
- `POST /api/chat` — `{ message, language, history }` -> Server-side Gemini AI interaction (`503` if unconfigured).

## Firestore Schema & Security
Defined in `firebase-blueprint.json` and enforced by `firestore.rules`:
- `/users/{userId}` — Private owner-only profile and preferences.
- `/users/{userId}/scans/{scanId}` — Owner-only scan history.
- `/users/{userId}/incidents/{incidentId}` — Owner-only incident response drafts (no passwords/OTPs/PINs).
- `/users/{userId}/progress/{moduleId}` — Owner-only Cyber Academy quiz progress.
- `/spamReports/{reportId}` — Published community phone reports with zero reporter PII.

## Local Testing & Build
```bash
# Run pure logic unit tests
npx --yes tsx --test src/utils/security.test.ts

# Type check & lint
npm run lint

# Build production frontend bundle
npm run build
```

> Please review and harden `firestore.rules` before sharing broadly in production.
