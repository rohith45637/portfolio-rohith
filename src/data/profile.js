/**
 * PROFILE DATA CONFIGURATION
 * -------------------------------------------------------------
 * Edit this file to customize your personal information, hero section,
 * stats cards, social links, and contact information.
 * All fields are editable. No need to touch React components.
 */

export const profile = {
  // Basic Identity
  name: "[YOUR NAME]",
  headline: "Cybersecurity Specialist & Security Systems Builder",
  subheadline: "Security • SOC • Ethical Hacking • Secure Systems",
  
  // Hero Section Introduction
  heroDescription: "Passionate cybersecurity professional dedicated to threat detection, incident response, defensive engineering, and building resilient systems against modern adversary tactics.",
  
  // Operational Status shown in the Hero HUD Badge
  systemStatus: {
    statusText: "OPERATIONAL // OPEN TO OPPORTUNITIES",
    level: "secure", // options: "secure" (green), "standby" (amber), "alert" (red)
    uptime: "99.98% SOC READINESS"
  },

  // Profile Avatar (Change to your image path or place your image in /public/images/profile/)
  avatar: "/images/profile/placeholder-avatar.svg",

  // Top Action CTAs in Hero
  ctas: {
    primary: { label: "View Projects", href: "#projects" },
    secondary: { label: "Explore Labs", href: "#labs" },
    resume: { label: "Download Resume", href: "/resume.pdf" },
    contact: { label: "Contact Me", href: "#contact" },
  },

  // About Me Section Narrative & Focus
  about: {
    title: "About Me",
    subtitle: "Defending perimeters, dissecting malware, and architecting secure digital ecosystems.",
    bioParagraphs: [
      "I am an enthusiastic cybersecurity professional with a hands-on approach to security operations, vulnerability assessment, and threat mitigation. My technical foundation spans defensive security (Blue Team), SIEM log correlation, network protocol analysis, and secure code engineering.",
      "I believe true security is not a barrier, but an enabler of resilient innovation. I spend my time analyzing telemetry in virtual labs, testing detection rules against simulated attacks, and building open-source security tools to automate repetitive workflows."
    ],
    technicalFocus: [
      "SOC Investigation & SIEM Correlation",
      "Network Protocol & Packet Forensics",
      "Vulnerability Assessment & Hardening",
      "Incident Response & Triage Workflows",
      "Threat Hunting & MITRE ATT&CK Mapping",
      "Secure System & Web Application Architecture"
    ],
    careerObjective: "Seeking to contribute as a Security Analyst / Security Engineer in a forward-thinking organization where I can apply rigorous analytical skills, proactive threat detection, and continuous defensive research.",
    currentLearning: [
      "Advanced SIEM Log Engineering (Splunk & Elastic)",
      "Cloud Security & Identity Governance (AWS / Azure)",
      "MITRE Caldera Automated Adversary Emulation"
    ],
  },

  // Editable Statistics Counters (Displayed in About Me)
  stats: [
    { label: "Real-Time Projects", value: "4+", detail: "Production & Security Tooling" },
    { label: "Hands-on Labs Completed", value: "15+", detail: "THM, HTB & Virtual Environments" },
    { label: "Certifications", value: "3+", detail: "Industry Recognized" },
    { label: "Core Security Technologies", value: "20+", detail: "Tools, Frameworks & Languages" },
  ],

  // Contact Information & Social Profiles
  contact: {
    email: "your.email@domain.com",
    linkedin: "https://linkedin.com/in/your-profile",
    github: "https://github.com/your-username",
    location: "Available for Remote & Relocation",
    availability: "Immediate / Notice Period",
  }
};
