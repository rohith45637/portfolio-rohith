import React from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { profile } from '../data/profile';

export default function Hero() {
  return (
    <section className="relative pt-36 pb-16 md:pt-44 md:pb-24 overflow-hidden subtle-grid">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Editorial Typography & CTAs (7 cols) */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Small Technical Label */}
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#32D583]" />
              <span className="text-xs font-mono tracking-widest text-[#A1A1AA] uppercase">
                {profile.heroLabel || "CYBERSECURITY / SOFTWARE / SECURITY"}
              </span>
            </div>

            {/* Very Large Heading */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-[#F5F5F5] tracking-tight leading-[1.08]">
              Building<br />
              secure digital<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5F5F5] via-[#4F7CFF] to-[#7C5CFF]">
                experiences.
              </span>
            </h1>

            {/* Short Professional Narrative */}
            <p className="text-base sm:text-lg text-[#A1A1AA] max-w-xl leading-relaxed pt-2">
              {profile.heroDescription}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#4F7CFF] text-white font-medium text-sm hover:bg-[#3D68EC] hover:translate-y-[-1px] active:translate-y-[0px] transition-all shadow-sm"
              >
                <span>VIEW PROJECTS</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="/resume.pdf"
                download="resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-transparent border border-white/[0.12] text-[#F5F5F5] font-medium text-sm hover:bg-white/[0.04] hover:border-white/[0.2] transition-all"
              >
                <span>DOWNLOAD RESUME</span>
                <ArrowDown className="w-4 h-4 text-[#A1A1AA]" />
              </a>
            </div>

          </div>

          {/* Right Column: Clean Profile Container & Minimal Technical Callouts (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-md">
              
              {/* Profile Card Container */}
              <div className="relative rounded-2xl bg-[#111113] border border-white/[0.08] p-3 shadow-2xl overflow-hidden">
                <div className="relative rounded-xl overflow-hidden bg-[#0A0A0B] aspect-[4/5]">
                  <img
                    src={profile.avatar}
                    alt={`${profile.name} - Cybersecurity Specialist`}
                    className="w-full h-full object-cover grayscale contrast-105 hover:grayscale-0 transition-all duration-500"
                    onError={(e) => {
                      e.target.src = '/images/profile/placeholder-avatar.svg';
                    }}
                  />
                  {/* Subtle vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-transparent to-transparent opacity-60 pointer-events-none" />
                </div>

                {/* Subtle Technical Accents */}
                <div className="mt-3 px-2 py-1 flex items-center justify-between text-[11px] font-mono text-[#A1A1AA] border-t border-white/[0.06]">
                  <div>
                    <span className="text-white/40">01 /</span> SECURITY
                  </div>
                  <div>
                    <span className="text-white/40">02 /</span> ENGINEERING
                  </div>
                  <div>
                    <span className="text-white/40">03 /</span> SYSTEMS
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Horizontal Information Strip Immediately Below Hero */}
        <div className="mt-20 pt-8 border-t border-white/[0.08]">
          <div className="flex flex-wrap items-center justify-between gap-y-4 text-xs font-mono tracking-wider text-[#A1A1AA] uppercase">
            <div className="flex items-center gap-2">
              <span className="text-white/40">●</span>
              <span>CYBERSECURITY</span>
            </div>
            <span className="hidden md:inline text-white/20">—</span>
            <div className="flex items-center gap-2">
              <span className="text-white/40">●</span>
              <span>SOFTWARE ARCHITECTURE</span>
            </div>
            <span className="hidden md:inline text-white/20">—</span>
            <div className="flex items-center gap-2">
              <span className="text-white/40">●</span>
              <span>SOC &amp; THREAT DETECTION</span>
            </div>
            <span className="hidden md:inline text-white/20">—</span>
            <div className="flex items-center gap-2">
              <span className="text-white/40">●</span>
              <span>PRACTICAL SECURITY LABS</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
