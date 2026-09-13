/**
 * REAL-TIME PROJECTS DATA
 * -------------------------------------------------------------
 * Real projects engineered by Rohith.
 * Supported action links:
 * - live: Direct URL to your deployed project
 * - github: Direct URL to your GitHub repository (only when valid)
 * - documentation: Direct URL to write-up or docs (only when valid)
 */

export const projects = [
  {
    id: "ai-interview-platform",
    title: "AI-Powered 1-to-1 Interview Platform",
    category: "Full Stack / AI System / Web Application",
    description: "Real-time interactive AI interview platform featuring dynamic technical question generation, voice and text candidate interaction, and automated multi-parameter evaluation of technical proficiency.",
    problemStatement: "Traditional technical interview processes lack scalable, objective, real-time evaluation that can simulate authentic 1-to-1 technical assessments while analyzing candidate responses on the fly.",
    solution: "Architected a responsive full-stack platform coordinating dynamic AI prompt orchestration, real-time audio/speech processing, structured evaluation rubrics, and automated score synthesis.",
    cybersecurityRelevance: "Implements strict client-server input sanitization, secure API credential isolation, session lifecycle management, and defensive rate-limiting against automated abuse.",
    technologies: ["React.js", "Node.js", "Python / FastAPI", "AI / LLM APIs", "WebSockets", "Tailwind CSS"],
    image: "/images/projects/soc-siem.svg",
    github: "",
    live: "https://ai-1-to-1-interview-1.onrender.com/",
    documentation: "",
    status: "LIVE",
    date: "2025 — 2026",
    featured: true,
  },
  {
    id: "smart-security-assistant",
    title: "Smart Security Assistant for Web Browser Extension",
    category: "Cybersecurity / Browser Security / Threat Detection",
    description: "Browser security extension engineered to protect users against phishing attacks, malicious redirects, and credential harvesting in real time through intelligent URL feature analysis.",
    problemStatement: "Web-borne phishing tactics constantly evolve using punycode, obfuscated subdomains, and zero-day URLs that bypass traditional static blocklists.",
    solution: "Developed a lightweight browser extension backed by a Python/Flask heuristic engine that inspects URI entropy, SSL certificate integrity, domain reputation, and structural anomalies to flag malicious destinations before user engagement.",
    cybersecurityRelevance: "Addresses endpoint defense, phishing mitigation, web traffic inspection, and real-time user protection against credential theft.",
    technologies: ["Python", "Flask", "JavaScript (ES6+)", "HTML5 / CSS3", "Chrome Extensions API", "REST API"],
    image: "/images/projects/threat-intel.svg",
    github: "https://github.com/rohith45637",
    live: "",
    documentation: "",
    status: "Completed",
    date: "2025",
    featured: true,
  },
  {
    id: "namba-oore-fixers",
    title: "Namba Oore Fixers — Civic Issue Reporting & Resolution System",
    category: "Full Stack Civic Tech / Municipal Infrastructure",
    description: "Enterprise-grade civic engagement platform enabling citizens to report local infrastructure hazards, upload geotagged images, and track municipal remediation progress in real time.",
    problemStatement: "Public grievance reporting is often fragmented, lacking transparency, photographic verification, and real-time status tracking between citizens and municipal authorities.",
    solution: "Constructed an end-to-end full stack architecture with React.js frontend, Spring Boot backend microservices, and MySQL relational persistence, supporting multipart image uploads and status state machines.",
    cybersecurityRelevance: "Features role-based access control (RBAC), SQL injection prevention via Spring Data JPA parameterized queries, secure multipart upload validation, and tamper-resistant audit logs.",
    technologies: ["React.js", "Java", "Spring Boot", "MySQL", "REST APIs", "Tailwind CSS"],
    image: "/images/projects/vulnerability-analyzer.svg",
    github: "https://github.com/rohith45637",
    live: "",
    documentation: "",
    status: "Completed",
    date: "2024 — 2025",
    featured: true,
  }
];
