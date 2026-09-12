import React, { useState } from 'react';
import { Terminal, Shield, Activity, CheckCircle2, ChevronRight } from 'lucide-react';
import { skillCategories } from '../data/skills';

// Rich contextual metadata for cybersecurity tools & proficiencies
const toolIntelligence = {
  "Wireshark & TShark": {
    role: "Packet Dissection & Protocol Inspection",
    application: "Deep packet inspection, decoding raw PCAP captures, TLS session decryption with premaster secrets, isolating anomalous C2 beaconing frequencies.",
    snippet: `tshark -r capture.pcap -Y "http.request or dns" -T fields -e ip.src -e dns.qry.name`,
    status: "PRIMARY FOCUS [DAILY TOOLING]"
  },
  "Nmap & Zenmap": {
    role: "Network Reconnaissance & Surface Mapping",
    application: "Active service banner grabbing, TCP SYN stealth scans, OS fingerprinting, NSE vulnerability discovery scripts, firewall bypass validation.",
    snippet: `nmap -sS -sV -sC -p- -T4 --open -oA recon_target 192.168.1.0/24`,
    status: "PRIMARY FOCUS [DAILY TOOLING]"
  },
  "Splunk Enterprise": {
    role: "SIEM Log Aggregation & Telemetry Queries",
    application: "Enterprise SPL query construction, correlation rules for brute-force detections, dashboard telemetry design, data model acceleration.",
    snippet: `index=security sourcetype=syslog (action="blocked" OR status=403) | stats count by src_ip | sort -count`,
    status: "PROFICIENT [OPERATIONAL]"
  },
  "Elasticsearch & Kibana": {
    role: "ELK Threat Hunting & Ingestion Pipeline",
    application: "Logstash/Filebeat ingestion pipelines, indexing Suricata EVE.json feeds, building Lucene queries, real-time threat hunting dashboards.",
    snippet: `GET /suricata-*/_search { "query": { "match": { "alert.signature": "ET SCAN" } } }`,
    status: "PROFICIENT [OPERATIONAL]"
  },
  "Burp Suite Community/Pro": {
    role: "Web Application Security & Proxy Interception",
    application: "HTTP/S traffic manipulation, repeater request inspection, automated active scanning, auth bypass, CSRF/XSS exploitation verification.",
    snippet: `GET /api/v2/users/me HTTP/1.1\nHost: target.internal\nAuthorization: Bearer <tampered_token>`,
    status: "PROFICIENT [OPERATIONAL]"
  },
  "Kali Linux / Parrot OS": {
    role: "Offensive & Defensive Security Workstation",
    application: "Primary Unix-based diagnostic platform, environment hardening, terminal workflow optimization, custom bash diagnostic wrappers.",
    snippet: `uname -a && sudo iptables -L -n -v --line-numbers`,
    status: "PRIMARY FOCUS [DAILY OS]"
  },
  "Suricata / Snort IDS": {
    role: "Network Intrusion Detection & Signatures",
    application: "Writing custom signature heuristics, monitoring network interfaces in promisc mode, parsing EVE alerts into SIEM platforms.",
    snippet: `alert tcp $EXTERNAL_NET any -> $HOME_NET 22 (msg:"SSH Brute-Force Alert"; threshold:type both, count 5, seconds 60;)`,
    status: "PROFICIENT [OPERATIONAL]"
  },
  "Volatility Memory Analysis": {
    role: "Digital Forensics & Memory Artifact Extraction",
    application: "RAM dump analysis, DLL injection detection via malfind, process tree reconstruction, hidden kernel modules identification.",
    snippet: `python3 vol.py -f memdump.raw windows.malfind.Malfind --dump`,
    status: "OPERATIONAL [FORENSICS]"
  },
  "Python 3 (Security Scripting, Sockets)": {
    role: "Custom Security Scripting & Automation",
    application: "Automating API queries to threat intel feeds (MISP/AlienVault), asynchronous network scanners, custom log parsers, exploit verification scripts.",
    snippet: `import socket, asyncio\nasync def probe(host, port):\n    conn = await asyncio.open_connection(host, port)`,
    status: "PRIMARY FOCUS [CORE LANGUAGE]"
  },
  "Bash & Linux Shell Scripting": {
    role: "Systems Automation & Log Parsing",
    application: "Sed/awk/grep pipelines for high-speed log slicing, automated backup rotations, hardened server provisioning, system audit cron jobs.",
    snippet: `grep -E "Failed password" /var/log/auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr`,
    status: "PRIMARY FOCUS [DAILY TOOLING]"
  },
  "SOC Investigation & Triage": {
    role: "Incident Response & Alert Verification",
    application: "Validating true positives versus benign false positives, scoping lateral movement, containing compromised hosts, ticketing escalations.",
    snippet: `Workflow: Ingest Alert -> Parse Telemetry -> Correlate IOCs -> Mitigate Threat -> File Root Cause`,
    status: "PRIMARY FOCUS [BLUE TEAM]"
  },
  "SIEM Log Correlation": {
    role: "Cross-Source Event Correlation",
    application: "Correlating disparate Windows Event IDs (4624/4625), Linux auth logs, and perimeter firewall blocks to reconstruct attack kill chains.",
    snippet: `EventCode=4625 (Failed Logon) -> Followed within 60s by EventCode=4624 (Type 10 RemoteInteractive)`,
    status: "PRIMARY FOCUS [BLUE TEAM]"
  },
  "Threat Detection & MITRE ATT&CK": {
    role: "Tactics, Techniques & Procedures (TTPs)",
    application: "Mapping attacker behavior across Initial Access (TA0001), Persistence (TA0003), and Exfiltration (TA0010) to validate defensive controls.",
    snippet: `T1110 (Brute Force) -> T1059 (Command & Scripting Interpreter) -> T1071 (Application Layer Protocol)`,
    status: "PRIMARY FOCUS [DEFENSE]"
  },
  "Docker & Container Isolation": {
    role: "Container Hardening & Sandbox Deployment",
    application: "Deploying isolated malware detonation sandboxes, rootless containers, multi-stage secure builds, minimal attack-surface base images.",
    snippet: `docker run --rm --security-opt=no-new-privileges:true --cap-drop=ALL -d sandbox-service`,
    status: "PROFICIENT [INFRASTRUCTURE]"
  },
  "Linux Administration (Debian, Ubuntu, RHEL)": {
    role: "Hardened OS Engineering",
    application: "UFW/iptables configuration, SSH key enforcement, disabling root logins, kernel parameter sysctl hardening, permission auditing.",
    snippet: `sudo chmod 700 ~/.ssh && sudo chmod 600 ~/.ssh/authorized_keys && sudo sysctl -p /etc/sysctl.d/99-security.conf`,
    status: "PRIMARY FOCUS [CORE OS]"
  }
};

export default function Skills() {
  // Default to Wireshark or primary tool
  const [inspectedName, setInspectedName] = useState("Wireshark & TShark");
  const [inspectedCategory, setInspectedCategory] = useState("Security Tools & Telemetry");
  const [inspectedLevel, setInspectedLevel] = useState("Primary Focus");

  const currentInfo = toolIntelligence[inspectedName] || {
    role: `${inspectedLevel} Competency`,
    application: `Applied in defensive cybersecurity operations, technical system analysis, and production threat hunting workflows.`,
    snippet: `// telemetry monitor: active monitoring for ${inspectedName}\nsystemctl status security-telemetry.service`,
    status: `${inspectedLevel.toUpperCase()} [OPERATIONAL]`
  };

  const handleSelectSkill = (skill, categoryTitle) => {
    setInspectedName(skill.name);
    setInspectedCategory(categoryTitle);
    setInspectedLevel(skill.level);
  };

  return (
    <section id="skills" className="py-24 md:py-32 border-t border-white/[0.08] relative bg-[#07070A]">
      {/* Background Aurora Lighting */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-[#4F7CFF]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-[#2DD4A8]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-left mb-14">
          <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE] tracking-widest uppercase mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-pulse" />
            <span>04 / SKILLS &amp; PROFICIENCIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F5F5F5] tracking-tight">
            Security disciplines &amp; interactive telemetry.
          </h2>
          <p className="mt-3 text-base text-[#A1A1AA] max-w-2xl">
            Hover or select any competency to inspect operational diagnostic parameters, terminal syntax, and applied defensive workflows.
          </p>
        </div>

        {/* 2-Column Layout: Skills Domains on Left (7 cols), Live Tool Inspector on Right (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
          
          {/* Left: Domains & Interactive Chips (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {skillCategories.map((group, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#0E1017]/90 border border-white/[0.08] hover:border-white/[0.15] p-6 backdrop-blur-xl transition-all shadow-lg"
              >
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.06] mb-4">
                  <div>
                    <span className="text-[10px] font-mono text-[#22D3EE] uppercase tracking-wider">
                      0{idx + 1} // DOMAIN
                    </span>
                    <h3 className="text-lg font-bold text-[#F5F5F5]">
                      {group.category}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-[#71717A]">
                    {group.skills.length} COMPETENCIES
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, sIdx) => {
                    const isInspected = inspectedName === skill.name;
                    return (
                      <button
                        key={sIdx}
                        onClick={() => handleSelectSkill(skill, group.category)}
                        onMouseEnter={() => handleSelectSkill(skill, group.category)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                          isInspected
                            ? 'bg-[#4F7CFF] text-white font-semibold shadow-lg shadow-[#4F7CFF]/30 border border-[#4F7CFF]'
                            : 'bg-white/[0.03] text-[#A1A1AA] hover:text-white hover:bg-white/[0.08] border border-white/[0.06]'
                        }`}
                      >
                        <span>{skill.name}</span>
                        {isInspected && <CheckCircle2 className="w-3 h-3 text-white" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Right: Sticky Live Security Tool Inspector (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-2xl bg-[#0B0D12] border border-white/[0.12] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl relative overflow-hidden text-left">
              {/* Top Neon Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#4F7CFF] via-[#22D3EE] to-[#2DD4A8]" />
              
              {/* Inspector Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#2DD4A8] animate-ping" />
                  <span className="text-xs font-mono font-bold tracking-widest text-[#2DD4A8]">
                    LIVE TOOL INSPECTOR
                  </span>
                </div>
                <span className="text-[10px] font-mono text-[#71717A] uppercase">
                  HUD TELEMETRY
                </span>
              </div>

              {/* Inspected Tool Name & Category */}
              <div className="py-5 space-y-2">
                <div className="text-[11px] font-mono text-[#22D3EE] uppercase tracking-wider">
                  {inspectedCategory}
                </div>
                <h3 className="text-2xl font-extrabold text-[#F5F5F5] tracking-tight">
                  {inspectedName}
                </h3>
                <div className="pt-1">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold tracking-wider text-[#4F7CFF] bg-[#4F7CFF]/10 border border-[#4F7CFF]/20">
                    {currentInfo.status}
                  </span>
                </div>
              </div>

              {/* Practical Operational Context */}
              <div className="space-y-4 pt-4 border-t border-white/[0.08]">
                <div>
                  <div className="text-[11px] font-mono text-[#A1A1AA] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-[#22D3EE]" />
                    <span>OPERATIONAL ROLE</span>
                  </div>
                  <p className="text-sm font-semibold text-[#F5F5F5]">
                    {currentInfo.role}
                  </p>
                </div>

                <div>
                  <div className="text-[11px] font-mono text-[#A1A1AA] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-[#4F7CFF]" />
                    <span>PRACTICAL APPLICATION</span>
                  </div>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    {currentInfo.application}
                  </p>
                </div>

                {/* Diagnostic Command / Syntax Snippet */}
                <div>
                  <div className="text-[11px] font-mono text-[#A1A1AA] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-[#2DD4A8]" />
                    <span>FIELD SYNTAX / RULE PATTERN</span>
                  </div>
                  <div className="mt-2 p-3 rounded-xl bg-[#07070A] border border-white/[0.08] font-mono text-xs text-[#2DD4A8] overflow-x-auto whitespace-pre-wrap leading-relaxed shadow-inner">
                    {currentInfo.snippet}
                  </div>
                </div>
              </div>

              {/* Micro Helper */}
              <div className="pt-6 mt-6 border-t border-white/[0.06] text-[11px] font-mono text-[#71717A] flex items-center justify-between">
                <span>INTERACTIVE HUD ACTIVE</span>
                <span className="flex items-center gap-1">
                  <span>SELECT ANY SKILL</span>
                  <ChevronRight className="w-3 h-3" />
                </span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
