# 🛡️ Modern Cybersecurity Portfolio & Security Engineering Showcase

A complete, production-grade, highly responsive Cybersecurity Portfolio designed to communicate **60% Cybersecurity Identity** and **40% Professional, Premium & Aesthetic Design**.

Engineered for recruiters, security managers, and technical interviewers to assess your technical competencies within 30–60 seconds, while giving you complete freedom to add projects, labs, credentials, and write-ups without editing UI components.

---

## ⚡ Key Highlights

- **⚡ Lightning-Fast Static Architecture**: Built with React 19, Vite 8, and Tailwind CSS v4. Bundles in milliseconds and deploys effortlessly on Render Static Site.
- **🛡️ 60% Cyber / 40% Professional Visual Balance**: Security HUD operational indicators, digital reticles, subtle neon accents (electric blue, cyan, violet, security green), without noisy matrix rain or childish gimmicks.
- **📂 Centralized Data Management**: Zero programming knowledge required to update your portfolio. Edit clean JavaScript objects in `src/data/`.
- **🧪 Scalable Cybersecurity Labs Section**: Built to scale to 50+ labs with real-time text search, category filters (SOC Labs, Blue Team, Network Security, Web Security, Forensics, Linux Security, CTF), and difficulty filters (Beginner, Intermediate, Advanced).
- **🚀 Project Showcase with Live Direct Links**: Every project card directly links to your live deployment, GitHub repository, and technical documentation.
- **🏆 Verification & Credential Gallery**: High-resolution certificate preview modal and one-click direct verification links to Credly, Coursera, or issuing authorities.
- **📄 Resume Integration**: Direct download and view buttons pointing to `/resume.pdf`.
- **🔒 Security Hardened**: All external links enforce `rel="noopener noreferrer"`, zero exposed secrets, and strict semantic HTML.
- **♿ Fully Responsive & Accessible**: Works across mobile, tablet, laptop, and ultra-wide monitors. Includes `prefers-reduced-motion` overrides and visible focus indicators.

---

## 📁 Project Architecture & Folder Structure

```text
portfolio/
├── public/
│   ├── _redirects                     # Render SPA rewrite rule (/* /index.html 200)
│   ├── favicon.svg                    # Cyber shield favicon
│   ├── robots.txt                     # Search engine crawler instructions
│   ├── resume.pdf                     # Your downloadable resume file (replace with your own)
│   └── images/
│       ├── profile/
│       │   └── placeholder-avatar.svg # Profile photo / avatar
│       ├── projects/                  # Project preview screenshots & diagrams
│       │   ├── soc-siem.svg
│       │   ├── network-scanner.svg
│       │   ├── threat-intel.svg
│       │   └── vulnerability-analyzer.svg
│       ├── labs/                      # Lab topology and triage screenshots
│       │   ├── incident-response.svg
│       │   └── network-forensics.svg
│       └── certificates/              # Certificate scans & preview badges
│           └── cert-placeholder.svg
│
├── src/
│   ├── data/                          # ⭐️ ALL EDITABLE CONTENT LIVES HERE
│   │   ├── profile.js                 # Name, title, bio, stats, hero CTAs, email & socials
│   │   ├── projects.js                # Real-time projects & live links
│   │   ├── labs.js                    # Filterable cybersecurity labs & write-ups
│   │   ├── skills.js                  # Categorized skills matrix & badges
│   │   ├── certificates.js            # Accreditations & verify links
│   │   ├── experience.js              # Professional experience timeline
│   │   ├── education.js               # Academic degrees & coursework
│   │   └── achievements.js            # CTF rankings, hackathons & awards
│   │
│   ├── components/                    # UI Component Library (Leave untouched)
│   │   ├── Navbar.jsx                 # Sticky glassmorphism header & mobile drawer
│   │   ├── Hero.jsx                   # High-impact landing screen with HUD status
│   │   ├── About.jsx                  # 01 — About Me narrative & stats counters
│   │   ├── Projects.jsx               # 02 — Real-Time Projects showcase & modal
│   │   ├── Labs.jsx                   # 03 — Searchable & filterable labs repository
│   │   ├── Skills.jsx                 # 04 — Categorized security arsenal
│   │   ├── Certifications.jsx         # 05 — Certificate gallery & preview modal
│   │   ├── Experience.jsx             # 06 — Operational career timeline
│   │   ├── Education.jsx              # 07 — Academic credentials
│   │   ├── Achievements.jsx           # 08 — CTFs & honors
│   │   ├── Resume.jsx                 # 09 — Recruiter summary & PDF download
│   │   ├── Contact.jsx                # 10 — Contact hub, copy email & social links
│   │   ├── Footer.jsx                 # Security status, navigation & copyright
│   │   ├── Modal.jsx                  # Accessible popup dialog
│   │   ├── Icons.jsx                  # SVG brand icons (GitHub, LinkedIn)
│   │   └── ScrollProgress.jsx         # Top telemetry line & back-to-top button
│   │
│   ├── App.jsx                        # Main application layout
│   ├── main.jsx                       # React entrypoint
│   └── index.css                      # Tailwind v4 theme tokens & cyber styles
│
├── index.html                         # SEO tags, Open Graph & typography
├── vite.config.js                     # Vite build configuration
├── tailwind.config.js / postcss       # Tailwind CSS configuration
└── package.json                       # Dependencies & build scripts
```

---

## 🛠️ Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173/`.

### 3. Build for Production
```bash
npm run build
```
The optimized static bundle will be generated in `dist/`.

### 4. Preview Production Build
```bash
npm run preview
```

---

## ✍️ How to Customize Your Content (Step-by-Step)

### A. Personal Information & Contact (`src/data/profile.js`)
Open `src/data/profile.js` and edit:
- `name`: Your full name.
- `headline`: Your professional title (e.g. `Cybersecurity Specialist & Security Engineer`).
- `heroDescription`: Your elevator pitch.
- `stats`: The 4 cards in the About Me section (e.g. `Projects Completed`, `Security Labs`).
- `contact.email`: Your real email address.
- `contact.linkedin`: Your LinkedIn profile URL.
- `contact.github`: Your GitHub profile URL.

### B. Adding a New Project (`src/data/projects.js`)
Open `src/data/projects.js`. Copy one object inside the `projects` array and edit:
```javascript
{
  id: "my-new-project",
  title: "Cloud Threat Detection Pipeline",
  description: "Automated AWS CloudTrail telemetry analysis flagging unauthorized IAM role assumptions.",
  problemStatement: "Privilege escalation attempts went unnoticed in high-volume cloud audit logs.",
  solution: "Created Lambda triggers parsing CloudTrail events and alerting Slack when sensitive IAM policies change.",
  cybersecurityRelevance: "Demonstrates Cloud Security (AWS), Event-Driven Architecture, and IAM Auditing.",
  technologies: ["AWS", "Python", "Lambda", "CloudTrail", "Slack Webhook"],
  image: "/images/projects/soc-siem.svg", // Or place your screenshot in /public/images/projects/
  github: "https://github.com/your-username/cloud-threat-pipeline",
  live: "https://your-demo.onrender.com", // Leave as "" if no live demo
  documentation: "https://github.com/your-username/cloud-threat-pipeline#readme",
  status: "Active",
  date: "2024",
  featured: true, // true to show featured badge
}
```

### C. Adding a New Cybersecurity Lab (`src/data/labs.js`)
Open `src/data/labs.js`. Copy one object inside the `labs` array:
```javascript
{
  id: "lab-07",
  title: "Active Directory Kerberoasting Attack & Detection",
  category: "Blue Team", // Options: SOC Labs, Blue Team, Network Security, Web Security, etc.
  platform: "TryHackMe",
  difficulty: "Intermediate", // Options: Beginner, Intermediate, Advanced
  date: "2024",
  tools: ["Rubeus", "Wireshark", "Sysmon", "PowerShell"],
  skills: ["Kerberos Ticket Granting", "SPN Scanning", "Event ID 4769 Triage"],
  result: "Extracted and cracked RC4 ticket offline; deployed honeypot SPN account alerting on future scans.",
  screenshot: "/images/labs/incident-response.svg", // Or your lab screenshot
  writeup: "https://github.com/your-username/writeups/blob/main/kerberoasting.md",
  github: "https://github.com/your-username/writeups",
  external: "https://tryhackme.com/room/attacktivedirectory",
}
```

### D. Adding a Certificate (`src/data/certificates.js`)
Open `src/data/certificates.js`:
```javascript
{
  id: "cert-04",
  title: "Certified Ethical Hacker (CEH)",
  issuer: "EC-Council",
  date: "2024",
  credentialId: "ECC-1234567890",
  image: "/images/certificates/cert-placeholder.svg", // Or your certificate image in /public/images/certificates/
  verificationUrl: "https://aspen.eccouncil.org/verify",
  skills: ["Reconnaissance", "Vulnerability Scanning", "Network Sniffing", "System Hacking"],
  description: "Validates offensive security principles and vulnerability assessment methodologies."
}
```

### E. Replacing Your Profile Photo
1. Place your photo (JPEG, PNG, or WebP) in `public/images/profile/` (e.g. `my-photo.jpg`).
2. Open `src/data/profile.js`.
3. Set `avatar: "/images/profile/my-photo.jpg"`.

### F. Replacing Your Resume PDF
1. Save your resume PDF as `resume.pdf`.
2. Copy it into the `public/` directory, replacing the placeholder `public/resume.pdf`.
3. Both the **Download Resume** and **View in New Tab** buttons will automatically serve your updated resume!

### G. Changing Website Colors & Theme Tokens
Open `src/index.css`. All colors are managed by CSS variables at the top:
```css
:root {
  --cyber-blue: #0A84FF;    /* Primary brand & interactive focus */
  --cyber-cyan: #00F0FF;    /* Secondary tech accents & live signals */
  --cyber-violet: #8B5CF6;  /* Special badges & telemetry */
  --cyber-green: #10B981;   /* Operational status & verified badges */
  --cyber-amber: #F59E0B;   /* Warnings & intermediate tags */
  --cyber-red: #EF4444;     /* Critical alerts only */
}
```
Change any hex value to update the color everywhere across all components!

---

## 🚀 Render Deployment (Static Site)

This project is pre-configured for instant zero-configuration deployment as a **Render Static Site**.

1. Push your project to a GitHub repository:
   ```bash
   git add .
   git commit -m "Initial cybersecurity portfolio commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git push -u origin main
   ```
2. Log into [Render Dashboard](https://dashboard.render.com/).
3. Click **New +** → **Static Site**.
4. Connect your GitHub repository.
5. Set the build settings:
   - **Name**: `your-portfolio-name`
   - **Branch**: `main`
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
6. Click **Create Static Site**.
7. Render will build and deploy your site in ~30 seconds!
8. **SPA Routing**: The `public/_redirects` file (`/* /index.html 200`) ensures direct routes or refreshing never returns a 404 error.

---

## 🔒 Security Best Practices Implemented

- **Safe External Navigation**: All outbound links include `rel="noopener noreferrer"` preventing tab-nabbing attacks.
- **Zero Exposed Secrets**: No hardcoded API keys, private tokens, or backend credentials.
- **No Unsafe HTML**: All content is sanitized and rendered via React JSX (no `dangerouslySetInnerHTML`).
- **Minimal Clean Dependencies**: Only standard React, Vite, Tailwind CSS, and Lucide React.
