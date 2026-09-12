export const skillCategories = [
  {
    category: "Security Operations & Defense",
    iconName: "Shield",
    description: "Defensive engineering, threat analysis, and SOC monitoring workflows.",
    skills: [
      { name: "SOC Investigation & Triage", level: "Primary Focus" },
      { name: "SIEM Log Correlation", level: "Primary Focus" },
      { name: "Incident Response", level: "Proficient" },
      { name: "Threat Detection & MITRE ATT&CK", level: "Primary Focus" },
      { name: "Vulnerability Assessment", level: "Proficient" },
      { name: "Network Security & Protocols", level: "Proficient" },
      { name: "Web Application Security (OWASP)", level: "Proficient" },
      { name: "Digital Forensics Basics", level: "Operational" },
    ]
  },
  {
    category: "Security Tools & Telemetry",
    iconName: "Terminal",
    description: "Industry-standard diagnostic utilities, packet analyzers, and platforms.",
    skills: [
      { name: "Wireshark & TShark", level: "Primary Focus" },
      { name: "Nmap & Zenmap", level: "Primary Focus" },
      { name: "Splunk Enterprise", level: "Proficient" },
      { name: "Elasticsearch & Kibana", level: "Proficient" },
      { name: "Burp Suite Community/Pro", level: "Proficient" },
      { name: "Metasploit Framework", level: "Operational" },
      { name: "Kali Linux / Parrot OS", level: "Primary Focus" },
      { name: "Suricata / Snort IDS", level: "Proficient" },
      { name: "Volatility Memory Analysis", level: "Operational" },
    ]
  },
  {
    category: "Programming & Automation",
    iconName: "Code2",
    description: "Security scripting, automation, API integration, and database querying.",
    skills: [
      { name: "Python 3 (Security Scripting, Sockets)", level: "Primary Focus" },
      { name: "Bash & Linux Shell Scripting", level: "Primary Focus" },
      { name: "SQL (PostgreSQL / MySQL Queries)", level: "Proficient" },
      { name: "JavaScript / TypeScript", level: "Proficient" },
      { name: "PowerShell Scripting", level: "Operational" },
      { name: "C / C++ Basics", level: "Familiar" },
    ]
  },
  {
    category: "Development & Web Architecture",
    iconName: "Layers",
    description: "Building secure frontend interfaces, APIs, and understanding software attack vectors.",
    skills: [
      { name: "HTML5 & CSS3 / Modern Flexbox & Grid", level: "Proficient" },
      { name: "React & Modern SPA Development", level: "Proficient" },
      { name: "Node.js & Express REST APIs", level: "Proficient" },
      { name: "Git, GitHub & Version Control", level: "Primary Focus" },
      { name: "Secure Coding Guidelines", level: "Proficient" },
    ]
  },
  {
    category: "Infrastructure, Systems & Cloud",
    iconName: "Server",
    description: "Operating systems, virtualization, containers, and cloud fundamentals.",
    skills: [
      { name: "Linux Administration (Debian, Ubuntu, RHEL)", level: "Primary Focus" },
      { name: "Docker & Container Isolation", level: "Proficient" },
      { name: "Cloud Fundamentals (AWS / Azure)", level: "Operational" },
      { name: "TCP/IP, DNS, DHCP, VPN Architecture", level: "Primary Focus" },
      { name: "Firewalls (UFW, iptables, pfSense)", level: "Proficient" },
      { name: "VirtualBox / VMware Workstation", level: "Primary Focus" },
    ]
  }
];
