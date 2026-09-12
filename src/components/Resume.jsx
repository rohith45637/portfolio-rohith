import React from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { profile } from '../data/profile';

export default function Resume() {
  return (
    <section id="resume" className="py-24 md:py-32 border-t border-white/[0.08] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Strong Editorial Resume Block */}
        <div className="rounded-3xl bg-gradient-to-br from-[#111113] via-[#17171A] to-[#111113] border border-white/[0.1] p-8 sm:p-14 text-left relative overflow-hidden shadow-2xl">
          
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#4F7CFF]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#7C5CFF]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="text-xs font-mono text-[#A1A1AA] tracking-widest uppercase">
              09 / OFFICIAL RESUME
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#F5F5F5] tracking-tight leading-tight">
              Ready to build<br />
              secure systems?
            </h2>

            <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-2xl">
              Download my complete curriculum vitae covering security engineering proficiencies, verified SOC investigation write-ups, and academic coursework.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href={profile.ctas.resume.href}
                download="resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#0A0A0B] font-semibold text-sm hover:bg-[#F5F5F5] transition-all shadow-md group"
              >
                <span>DOWNLOAD RESUME</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href={profile.ctas.resume.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.06] text-[#F5F5F5] font-medium text-sm border border-white/[0.1] hover:bg-white/[0.12] transition-all"
              >
                <span>VIEW IN NEW TAB</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
