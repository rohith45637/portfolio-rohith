/**
 * REAL-TIME PROJECTS DATA
 * -------------------------------------------------------------
 * To add a new project:
 * Copy and paste an existing project object below and fill in your details.
 * Set 'featured: true' for top highlight cards.
 * Supported action links:
 * - live: Direct URL to your deployed project (e.g., on Render, Vercel)
 * - github: Direct URL to your GitHub repository
 * - documentation: Direct URL to your write-up, blog post, or docs
 */

export const projects = [
  {
    id: "siem-sentinel",
    title: "SOC SIEM Correlation & Automated Triage Engine",
    description: "An automated threat detection pipeline integrating Suricata IDS logs into an Elasticsearch/Splunk telemetry stream to flag brute-force and port scans in real time.",
    problemStatement: "Small SOC teams suffer from alert fatigue and slow manual triage when correlating raw network IDS alerts with host authentication logs.",
    solution: "Developed an asynchronous Python event pipeline that parses JSON log feeds, applies MITRE ATT&CK rule heuristics, calculates risk scores, and pushes prioritized alerts to a central dashboard.",
    cybersecurityRelevance: "Demonstrates hands-on mastery of Blue Team workflows, SIEM ingestion architectures, alert enrichment, and automated incident containment.",
    technologies: ["Python", "Elasticsearch", "Splunk", "Suricata", "Docker", "REST API"],
    image: "/images/projects/soc-siem.svg",
    github: "https://github.com/your-username/siem-alert-triage",
    live: "https://siem-triage-demo.onrender.com",
    documentation: "https://github.com/your-username/siem-alert-triage#readme",
    status: "Production Ready",
    date: "2024",
    featured: true,
  },
  {
    id: "network-recon",
    title: "Fast Multi-Threaded TCP/UDP Network Scanner",
    description: "High-performance network reconnaissance utility designed to detect open ports, fingerprint service banners, and isolate rogue devices with minimal network footprint.",
    problemStatement: "Standard scanning scripts often trigger IDS rate limits or consume excessive system threads without parsing TLS certs and service metadata properly.",
    solution: "Engineered a concurrent socket scanner utilizing non-blocking asynchronous I/O and custom banner-grabbing heuristics to map subnets 4x faster with configurable packet pacing.",
    cybersecurityRelevance: "Essential foundation in networking, TCP/IP handshakes, raw socket programming, and passive service enumeration.",
    technologies: ["Python", "AsyncIO", "Raw Sockets", "Nmap Engine", "Bash"],
    image: "/images/projects/network-scanner.svg",
    github: "https://github.com/your-username/fast-net-recon",
    live: "",
    documentation: "https://github.com/your-username/fast-net-recon/wiki",
    status: "Maintained",
    date: "2024",
    featured: true,
  },
  {
    id: "threat-intel-aggregator",
    title: "OSINT Threat Intelligence & IOC Feed Harvester",
    description: "Automated threat feed harvester that gathers, deduplicates, and scores malicious IPs, domains, and hashes from open-source threat intelligence (MISP, AlienVault OTX, URLhaus).",
    problemStatement: "Security analysts waste hours manually querying multiple threat reputation portals during phishing and malware triage.",
    solution: "Constructed an automated aggregator that queries multiple public feeds, validates cryptographic hashes, removes expired indicators, and outputs clean STIX/TAXII compatible JSON feeds.",
    cybersecurityRelevance: "Directly relates to Threat Intelligence (CTI), Indicators of Compromise (IOC) management, and defensive firewall rule synchronization.",
    technologies: ["Python", "AlienVault OTX API", "MISP", "Redis", "FastAPI"],
    image: "/images/projects/threat-intel.svg",
    github: "https://github.com/your-username/ioc-intel-harvester",
    live: "https://threat-intel-demo.onrender.com",
    documentation: "https://github.com/your-username/ioc-intel-harvester/blob/main/DOCS.md",
    status: "Active",
    date: "2023",
    featured: true,
  },
  {
    id: "vuln-scanner",
    title: "Automated Web Security & CVSS Vulnerability Assessor",
    description: "Lightweight web application scanner auditing security headers (CSP, HSTS, X-Frame-Options), cookie flags, and detecting classic injection attack surfaces.",
    problemStatement: "Modern web endpoints frequently deploy missing fundamental HTTP defense headers or expose verbose debug stack traces to unauthenticated visitors.",
    solution: "Built a CLI and Web inspection service that crawls defined paths, simulates benign payloads, validates defense headers against OWASP Top 10 recommendations, and outputs PDF audit reports.",
    cybersecurityRelevance: "Demonstrates practical understanding of Application Security (AppSec), OWASP Top 10 defenses, and secure HTTP transport enforcement.",
    technologies: ["Node.js", "Express", "OWASP ZAP API", "Puppeteer", "Tailwind CSS"],
    image: "/images/projects/vulnerability-analyzer.svg",
    github: "https://github.com/your-username/web-security-audit",
    live: "https://web-vuln-audit.onrender.com",
    documentation: "https://github.com/your-username/web-security-audit#readme",
    status: "Completed",
    date: "2023",
    featured: false,
  }
];
