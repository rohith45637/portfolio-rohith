export const experiences = [
  {
    id: "exp-01",
    role: "Cybersecurity Analyst Intern / Trainee",
    organization: "[ENTER COMPANY / ORGANIZATION NAME]",
    location: "Remote / On-site",
    duration: "June 2024 — Present",
    type: "Internship",
    responsibilities: [
      "Monitored incoming security telemetry and alerts across SIEM dashboards, triaging potential security incidents.",
      "Conducted weekly vulnerability scans on test web servers and identified outdated library dependencies.",
      "Collaborated with senior analysts to draft Incident Triage Playbooks and tune false-positive alert rules.",
      "Performed initial packet dissection and malicious email header analysis during simulated phishing drills."
    ],
    technologies: ["Splunk", "Wireshark", "Nmap", "Suricata", "Linux", "MITRE ATT&CK"],
    achievements: [
      "Reduced alert triage queue time by 25% by writing automated Python enrichment scripts.",
      "Documented 5 comprehensive incident response guides adopted by the junior analyst team."
    ]
  },
  {
    id: "exp-02",
    role: "Security Research & Lab Builder",
    organization: "Independent Virtual Security Lab",
    location: "Personal Environment",
    duration: "2023 — 2024",
    type: "Technical Experience",
    responsibilities: [
      "Architected a virtual enterprise network incorporating Active Directory, Windows Domain Controllers, and Linux bastions.",
      "Configured pfSense firewall with isolated DMZ subnets and deployed Snort IDS for continuous perimeter inspection.",
      "Simulated red-team adversarial persistence techniques and analyzed behavioral Sysmon telemetry logs."
    ],
    technologies: ["Active Directory", "pfSense", "Sysmon", "Elasticsearch", "VirtualBox", "PowerShell"],
    achievements: [
      "Maintained 99.9% uptime on homelab logging infrastructure with automated log rotation scripts.",
      "Successfully identified and mitigated 10+ simulated privilege escalation attacks."
    ]
  }
];
