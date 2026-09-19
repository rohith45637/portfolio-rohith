import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { profile } from '../data/profile';
import MagneticButton from './MagneticButton';
import SectionWatermark from './SectionWatermark';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 border-t border-white/[0.08] relative bg-transparent overflow-hidden">
      {/* Huge Section Background Title with Clipped Light Sweep */}
      <SectionWatermark text="CONTACT" theme="blue-cyan-violet" />

      {/* Aurora Ambient Glow */}
      <div className="absolute top-1/2 -left-32 w-80 h-80 bg-[#4F7CFF]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 -right-32 w-80 h-80 bg-[#2DD4A8]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-left relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left: Large Heading (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE] tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-pulse" />
              <span>11 / CONTACT</span>
            </div>
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-[#F5F5F5] tracking-tight leading-[1.05]">
              Let's<br />
              connect.
            </h2>
            <p className="text-base text-[#A1A1AA] max-w-sm pt-2 leading-relaxed">
              Available for full-time security engineering roles, internships, and technical collaborations.
            </p>
            <div className="pt-4 flex items-center gap-2 text-xs font-mono text-[#2DD4A8]">
              <span className="w-2 h-2 rounded-full bg-[#2DD4A8] animate-pulse" />
              <span>RESPONSE TIME &lt; 24H • ENCRYPTED COMMS WELCOME</span>
            </div>
          </div>

          {/* Right: Large Clickable Links (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center divide-y divide-white/[0.08]">
            
            {/* Email Link & One-Click Copy */}
            <div className="py-6 flex items-center justify-between group">
              <div>
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] group-hover:text-[#4F7CFF] transition-colors"
                >
                  EMAIL
                </a>
                <div className="text-xs font-mono text-[#71717A] mt-1">
                  {profile.contact.email}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded-xl text-xs font-mono text-[#A1A1AA] hover:text-white hover:bg-white/[0.06] transition cursor-pointer"
                  title="Copy email to clipboard"
                >
                  {copied ? <Check className="w-4 h-4 text-[#2DD4A8]" /> : <Copy className="w-4 h-4" />}
                </button>
                <MagneticButton
                  href={`mailto:${profile.contact.email}`}
                  className="p-2.5 rounded-xl text-[#A1A1AA] group-hover:text-white group-hover:translate-x-1 hover:bg-white/[0.06] transition-all cursor-pointer"
                >
                  <ArrowUpRight className="w-6 h-6" />
                </MagneticButton>
              </div>
            </div>

            {/* LinkedIn Link */}
            <div className="py-6 flex items-center justify-between group">
              <div>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] group-hover:text-[#4F7CFF] transition-colors"
                >
                  LINKEDIN
                </a>
                <div className="text-xs font-mono text-[#71717A] mt-1">
                  Professional timeline &amp; endorsements
                </div>
              </div>

              <MagneticButton
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl text-[#A1A1AA] group-hover:text-white group-hover:translate-x-1 hover:bg-white/[0.06] transition-all cursor-pointer"
              >
                <ArrowUpRight className="w-6 h-6" />
              </MagneticButton>
            </div>

            {/* GitHub Link */}
            <div className="py-6 flex items-center justify-between group">
              <div>
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] group-hover:text-[#4F7CFF] transition-colors"
                >
                  GITHUB
                </a>
                <div className="text-xs font-mono text-[#71717A] mt-1">
                  Open source tooling &amp; security scripts
                </div>
              </div>

              <MagneticButton
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl text-[#A1A1AA] group-hover:text-white group-hover:translate-x-1 hover:bg-white/[0.06] transition-all cursor-pointer"
              >
                <ArrowUpRight className="w-6 h-6" />
              </MagneticButton>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
