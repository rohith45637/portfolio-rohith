import React, { useState } from 'react';
import { Terminal, Shield, Activity, CheckCircle2, ChevronRight } from 'lucide-react';
import { skillCategories } from '../data/skills';
import SectionWatermark from './SectionWatermark';

// Rich contextual metadata for cybersecurity tools & engineering proficiencies
const toolIntelligence = {
  "Python": {
    role: "Core Programming, Automation & Security Scripting",
    application: "Developing automated threat detection heuristics, asynchronous network utilities, URL analysis engines, and Flask backend microservices.",
    snippet: `import socket, urllib.parse, hashlib\ndef inspect_target(url):\n    domain = urllib.parse.urlparse(url).netloc\n    return socket.gethostbyname(domain)`,
    status: "PRIMARY FOCUS [CORE LANGUAGE]"
  },
  "Java": {
    role: "Enterprise Application & Secure Backend Systems",
    application: "Designing object-oriented backend architectures, secure persistence models, and robust enterprise services utilizing Spring Boot and JPA.",
    snippet: `@RestController\n@RequestMapping("/api/v1/security")\npublic class SecurityAuditController {\n    @GetMapping("/status") public ResponseEntity<?> getStatus() { ... }\n}`,
    status: "PROFICIENT [ENTERPRISE CORE]"
  },
  "JavaScript": {
    role: "Dynamic Web Systems & Browser Security Extensions",
    application: "Client-side interactivity, Chrome Extension content/background scripts, DOM manipulation, and asynchronous HTTP event handling.",
    snippet: `chrome.webNavigation.onBeforeNavigate.addListener((details) => {\n  evaluateUrlRisk(details.url);\n});`,
    status: "PROFICIENT [WEB & EXTENSIONS]"
  },
  "HTML": {
    role: "Semantic Web Architecture & DOM Structure",
    application: "Crafting structured, accessible web foundations with proper meta tags, secure iframe sandboxing, and defense against clickjacking.",
    snippet: `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'">`,
    status: "PRIMARY FOCUS [FOUNDATION]"
  },
  "CSS": {
    role: "Responsive Modern Layouts & Visual Systems",
    application: "Modern responsive grid/flexbox interfaces, custom design tokens, dark-mode styling, and Tailwind CSS utility architectures.",
    snippet: `@layer utilities {\n  .glass-hud { background: rgba(14, 16, 23, 0.85); backdrop-filter: blur(16px); }\n}`,
    status: "PROFICIENT [STYLING & UI]"
  },
  "React.js": {
    role: "Component-Driven SPA Architecture",
    application: "State-driven frontend architectures, custom hooks, virtual DOM optimization, and interactive cybersecurity telemetry dashboards.",
    snippet: `const [telemetry, setTelemetry] = useState({ status: "ACTIVE", threatScore: 0 });\nuseEffect(() => { streamLogs(); }, []);`,
    status: "PRIMARY FOCUS [FRONTEND ARCH]"
  },
  "Flask": {
    role: "Lightweight Python RESTful Microservices",
    application: "Engineering high-speed security endpoints, processing real-time extension queries, payload inspection, and modular API design.",
    snippet: `from flask import Flask, request, jsonify\napp = Flask(__name__)\n@app.route('/api/analyze', methods=['POST'])\ndef analyze(): return jsonify(result="SECURE")`,
    status: "PRIMARY FOCUS [MICROSERVICES]"
  },
  "Spring Boot": {
    role: "Enterprise Java Microservices & Security",
    application: "Building robust REST APIs, implementing Role-Based Access Control (RBAC), and connecting secure data repositories with Hibernate.",
    snippet: `@Bean\npublic SecurityFilterChain filterChain(HttpSecurity http) throws Exception {\n    return http.csrf(csrf -> csrf.disable()).authorizeHttpRequests(...).build();\n}`,
    status: "PROFICIENT [ENTERPRISE BACKEND]"
  },
  "REST API": {
    role: "Stateless Client-Server Architecture",
    application: "Designing standardized JSON contracts, parameterized endpoint routing, HTTP status semantics, and secure token authorization.",
    snippet: `POST /api/v1/auth/token HTTP/1.1\nContent-Type: application/json\n{"client_id": "auditor_01", "scope": "read:telemetry"}`,
    status: "PRIMARY FOCUS [INTEGRATION]"
  },
  "MySQL": {
    role: "Relational Persistence & Query Optimization",
    application: "Designing normalized schemas, enforcing foreign-key constraints, writing parameterized queries, and guarding against SQL injection vectors.",
    snippet: `SELECT log_id, event_type, ip_address FROM security_logs WHERE severity >= 4 ORDER BY timestamp DESC;`,
    status: "PRIMARY FOCUS [DATABASE ENGINE]"
  },
  "Cybersecurity Fundamentals": {
    role: "Core Defense Principles & Threat Landscapes",
    application: "Applying CIA Triad (Confidentiality, Integrity, Availability), threat vector analysis, defense in depth, and standard incident triage.",
    snippet: `Core Model: Defense-in-Depth -> Perimeter Firewall -> Host Hardening -> Least Privilege Access`,
    status: "PRIMARY FOCUS [SECURITY CORE]"
  },
  "Linux": {
    role: "Operating System Administration & System Hardening",
    application: "Debian/Ubuntu system administration, access control permissions, bash scripting, service hardening with systemd, and syslog analysis.",
    snippet: `sudo chmod 700 ~/.ssh && sudo chmod 600 ~/.ssh/authorized_keys && sudo ufw default deny incoming`,
    status: "PRIMARY FOCUS [CORE OS]"
  },
  "Security Fundamentals": {
    role: "Risk Evaluation & Secure Architecture",
    application: "Principle of least privilege, cryptographic validation, access control policies, secure credential management, and vulnerability mitigation.",
    snippet: `Verification: Cryptographic Hash Check -> SHA-256 validation for binary integrity & zero-trust auth`,
    status: "PRIMARY FOCUS [DEFENSIVE DISCIPLINE]"
  },
  "Selenium": {
    role: "Browser Automation & Dynamic Scraping",
    application: "Automating headless browser sessions, verifying web application flows, extracting dynamic DOM contents, and regression security checks.",
    snippet: `from selenium import webdriver\ndriver = webdriver.Chrome(options=options)\ndriver.get(target_url)`,
    status: "PROFICIENT [AUTOMATION]"
  },
  "BeautifulSoup": {
    role: "HTML Parsing & Heuristic Extraction",
    application: "High-speed parsing of DOM trees, isolating outbound href links, identifying unencrypted assets, and harvesting threat intelligence feeds.",
    snippet: `from bs4 import BeautifulSoup\nsoup = BeautifulSoup(html_content, 'html.parser')\nlinks = [a['href'] for a in soup.find_all('a', href=True)]`,
    status: "PROFICIENT [DATA EXTRACTION]"
  },
  "XPath": {
    role: "Precise DOM Querying & Node Navigation",
    application: "Constructing targeted XML/HTML queries, evaluating deeply nested DOM trees, and isolating dynamic page elements across complex web apps.",
    snippet: `//input[@type='password']/preceding-sibling::label | //form[contains(@action, 'login')]`,
    status: "PROFICIENT [QUERY LANGUAGE]"
  },
  "Git": {
    role: "Distributed Version Control & History Tracking",
    application: "Branch isolation, atomic commits, merge conflict resolution, cryptographic commit signing, and repository version auditing.",
    snippet: `git commit -s -m "feat(security): enforce parameterized queries and CSP headers"`,
    status: "PRIMARY FOCUS [VERSION CONTROL]"
  },
  "GitHub": {
    role: "Collaborative Code Review & CI/CD Pipelines",
    application: "Code review workflows, vulnerability alerts (Dependabot), pull request verification, and deployment automation.",
    snippet: `gh repo view rohith45637 --web && git push origin master`,
    status: "PRIMARY FOCUS [COLLABORATION]"
  }
};

export default function Skills() {
  // Default to Python
  const [inspectedName, setInspectedName] = useState("Python");
  const [inspectedCategory, setInspectedCategory] = useState("PROGRAMMING");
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
    <section id="skills" className="py-24 md:py-32 border-t border-white/[0.08] relative bg-transparent overflow-hidden">
      {/* Huge Section Background Title with Clipped Light Sweep */}
      <SectionWatermark text="SKILLS" theme="violet-blue" />

      {/* Background Aurora Lighting */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-[#4F7CFF]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-[#2DD4A8]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-left mb-14">
          <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE] tracking-widest uppercase mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-pulse" />
            <span>05 / SKILLS</span>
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
