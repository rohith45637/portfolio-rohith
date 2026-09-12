/**
 * PROFILE DATA CONFIGURATION
 * -------------------------------------------------------------
 * Edit this file to customize your personal information, hero section,
 * editorial metadata, social links, and contact information.
 * All fields are editable. No need to touch React components.
 */

export const profile = {
  // Monogram initials displayed in the floating navbar logo
  initials: "RS",

  // Basic Identity
  name: "Rohith",
  title: "Cybersecurity Engineer",
  headline: "Cybersecurity Specialist & Security Engineer",
  subheadline: "Security • SOC • Ethical Hacking • Secure Systems",
  
  // Hero Editorial Tagline
  heroLabel: "CYBERSECURITY / SOFTWARE / SECURITY",
  heroHeadline: "Building secure digital experiences.",
  heroDescription: "Passionate cybersecurity engineer dedicated to proactive threat detection, vulnerability mitigation, defensive systems architecture, and building resilient software against modern attack vectors.",
  
  // Editorial Metadata (Displayed in About Me)
  metadata: {
    basedIn: "India",
    focus: "Cybersecurity",
    currently: "B.E. Cybersecurity",
    interests: "SOC / Security / Development"
  },

  // Operational Status shown in subtle technical indicator
  systemStatus: {
    statusText: "OPERATIONAL // OPEN TO OPPORTUNITIES",
    level: "secure",
    uptime: "99.98% READINESS"
  },

  // Profile Avatar Image
  avatar: "/images/profile/placeholder-avatar.svg",

  // Top Action CTAs in Hero
  ctas: {
    primary: { label: "VIEW PROJECTS", href: "#projects" },
    secondary: { label: "EXPLORE LABS", href: "#labs" },
    resume: { label: "DOWNLOAD RESUME", href: "/resume.pdf" },
    contact: { label: "CONTACT ME", href: "#contact" },
  },

  // About Me Section Narrative
  about: {
    title: "About Me",
    subtitle: "Defending infrastructure, analyzing attack vectors, and engineering resilient digital environments.",
    bioParagraphs: [
      "I am a cybersecurity specialist with a strong engineering mindset focused on threat detection, blue team defense, security tooling, and secure code architecture. My approach bridges low-level network protocol analysis with modern application security standards.",
      "Rather than treating security as an afterthought or a friction point, I design defensive workflows, SIEM correlation pipelines, and automated triage scripts that proactively safeguard infrastructure against sophisticated threat actors."
    ],
    technicalFocus: [
      "SOC Telemetry & SIEM Correlation",
      "Network Protocol & Packet Forensics",
      "Vulnerability Assessment & Hardening",
      "Incident Response & Triage Workflows",
      "Threat Hunting & MITRE ATT&CK Mapping",
      "Secure System & Web Architecture"
    ],
    careerObjective: "Seeking to contribute as a Security Analyst / Security Engineer in an innovative team where I can apply rigorous technical investigation, automated detection engineering, and proactive defensive research.",
    currentLearning: [
      "Advanced SIEM Log Engineering (Splunk & Elastic)",
      "Cloud Security & Identity Governance (AWS / Azure)",
      "MITRE Caldera Automated Adversary Emulation"
    ],
  },

  // Contact Information & Social Profiles
  contact: {
    email: "your.email@domain.com",
    linkedin: "https://linkedin.com/in/your-profile",
    github: "https://github.com/your-username",
    location: "Available for Remote & Relocation",
    availability: "Open for Opportunities",
  }
};
