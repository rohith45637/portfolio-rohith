<p align="center">
  <img src="docs/assets/banner.svg" alt="portfolio-rohith — Obsidian Copper Banner" width="100%" />
</p>

# portfolio-rohith

A responsive 11-section Cybersecurity Engineering Portfolio built with **React 19**, **Vite 8**, **Tailwind CSS v4**, and **GSAP 3**, deployed as a static site at **[https://portfolio-rohith-r7fx.onrender.com/](https://portfolio-rohith-r7fx.onrender.com/)**.

---

## Overview & Problem Statement

Cybersecurity students and engineers need a single, fast-loading portfolio where recruiters and technical interviewers can evaluate real projects, practical security labs, internships, certifications, and resume credentials within a minute. `portfolio-rohith` decouples all portfolio data (`src/data/*.js`) from UI components (`src/components/*.jsx`) so content updates require zero layout rewrites while maintaining smooth scroll-driven transitions and static-site security.

---

## Key Features

- **11-Section Structured Portfolio (`src/App.jsx`):**
  1. `Hero` + technical `Marquee`
  2. `01` — `About`
  3. `02` — `Projects` (horizontal showcase & detail modal)
  4. `03` — `Internships` (vertical timeline & certificate lightbox)
  5. `04` — `Labs` (searchable & filterable cybersecurity labs)
  6. `05` — `Skills` (tool inspector HUD)
  7. `06` — `Certifications` (gallery & credential modal)
  8. `07` — `Experience`
  9. `08` — `Education`
  10. `09` — `Achievements`
  11. `10` — `Resume` (`/resume.pdf` view & download) + `11` — `Contact` & `Footer`
- **Data-Driven Content Modules (`src/data/`):** `profile.js`, `projects.js`, `internships.js`, `labs.js`, `skills.js`, `certificates.js`, `experience.js`, `education.js`, `achievements.js`.
- **Render Static Site SPA Routing:** Includes `public/_redirects` (`/* /index.html 200`) and `public/robots.txt`.
- **Clean Build & Lint Profile:** Verified zero warnings and zero errors under `oxlint` and sub-2-second production bundling via Vite 8.

---

## Tech Stack

<p align="center">
  <img src="docs/assets/tech-card.svg" alt="portfolio-rohith — Verified Stack & Build Evidence" width="100%" />
</p>

| Component | Package / Version |
| :--- | :--- |
| **UI Framework** | React `19.2.8`, React DOM `19.2.8` |
| **Build Tool** | Vite `8.3.0`, `@vitejs/plugin-react` `6.1.1` |
| **Styling & Motion** | Tailwind CSS `4.3.3` (`@tailwindcss/vite`), GSAP `3.15.0`, Lucide React `1.45.0` |
| **Linter** | `oxlint` `1.81.0` (configured via `.oxlintrc.json`) |

---

## Verified Architecture

<p align="center">
  <img src="docs/assets/architecture.svg" alt="portfolio-rohith — Verified Architecture" width="100%" />
</p>

---

## Verification & Build Evidence

Executed directly on `redesign/obsidian-copper` (`npm ci` + `npm run lint` + `npm run build`):

| Check | Command | Observed Result |
| :--- | :--- | :--- |
| **Linter** | `npm run lint` (`oxlint`) | **0 warnings, 0 errors** across `33` files (`42ms`, `104` rules) |
| **Production Build** | `npm run build` (`vite build`) | **Passed** (`1899 modules transformed`, `dist/` built in `1.17s`: `index.html` `2.70 kB`, CSS `66.09 kB`, JS `452.45 kB`) |
| **Unit Tests** | *(None configured)* | `0` test files present in repository (`package.json` exposes `dev`, `build`, `lint`, `preview`) |

---

## Development Timeline (`git log`)

| Date | Author | Summary | Commit |
| :--- | :--- | :--- | :--- |
| `2026-09-12` | `santhosh kumar` | Initial cybersecurity portfolio website & editorial UI redesign | `4be820b`, `da6187a` |
| `2026-09-12` | `santhosh kumar` | GSAP pinned horizontal showcase, 3D tilt labs, tool inspector HUD | `5ccea7c` |
| `2026-09-13` | `santhosh kumar` | Magnetic buttons, section transitions, Rohith personalization, Internships timeline | `c7052c8`, `701b9bd`, `4dbf484` |
| `2026-09-19` | `santhosh kumar` | Repository consolidation commit | `b2322ff` |

---

## Installation & Usage

### Prerequisites
- Node.js `20+` and `npm`

### Local Development
```bash
npm ci
npm run dev
```
Open `http://localhost:5173/` in your browser.

### Lint & Production Build
```bash
npm run lint
npm run build
npm run preview
```

---

## Troubleshooting & Data Hygiene Notes

- **Cross-source data review items (unchanged in code):**
  - `src/data/profile.js` lists `rhith409@gmail.com` while Rohith's current one-page resume uses `rohiithsaravanakumar@gmail.com`.
  - `src/data/projects.js` lists *Smart Security Assistant for Web Browser Extension* and *Namba Oore Fixers* linking to `https://github.com/rohith45637` (not currently present as public repositories on that profile).
  - `public/certificates/phoenix-internship-certificate.pdf` and `public/images/certificates/phoenix-internship-certificate.pdf` are identical duplicate PDF files (`474,336` bytes each).
- **Render Deployment:** Build command `npm run build`, publish directory `dist`, SPA rewrites handled by `public/_redirects`.

---

## Security Considerations

- See [SECURITY.md](SECURITY.md) for reporting security issues (`rohiithsaravanakumar@gmail.com`).
- Purely static frontend bundle with no embedded API keys or `.env` files.
- CI checks and dependency monitoring are defined in [`.github/workflows/ci.yml`](.github/workflows/ci.yml) and [`.github/dependabot.yml`](.github/dependabot.yml).

---

## Attribution

- Portfolio owner: **Rohith S.** (`rohith45637`).
- Primary implementation & git commit author: **santhosh kumar** (`sant20062006@gmail.com`) — attribution preserved in full.
