import React from 'react';

const items = [
  "CYBERSECURITY",
  "SOC INVESTIGATION",
  "THREAT HUNTING",
  "NETWORK FORENSICS",
  "INCIDENT RESPONSE",
  "SIEM LOG CORRELATION",
  "DEFENSIVE ENGINEERING",
  "VULNERABILITY MITIGATION",
  "PYTHON AUTOMATION",
  "LINUX HARDENING",
  "MITRE ATT&CK MAPPING"
];

export default function Marquee({ reverse = false }) {
  const repeatedItems = [...items, ...items];

  return (
    <div className="relative w-full overflow-hidden py-4 border-y border-white/[0.06] bg-[#07070A]/80 backdrop-blur-sm select-none">
      {/* Side Fade Gradients */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#07070A] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#07070A] to-transparent z-10 pointer-events-none" />

      <div className={reverse ? "animate-marquee-reverse" : "animate-marquee"}>
        {repeatedItems.map((item, idx) => (
          <div key={idx} className="flex items-center gap-6 px-4">
            <span className="text-xs font-mono tracking-widest text-[#A1A1AA] hover:text-[#4F7CFF] transition-colors">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]/40" />
          </div>
        ))}
      </div>
    </div>
  );
}
