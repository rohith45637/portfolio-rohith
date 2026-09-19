import React from 'react';
import { ArrowUpRight, Download, ShieldCheck } from 'lucide-react';
import { profile } from '../data/profile';
import MagneticButton from './MagneticButton';
import SectionWatermark from './SectionWatermark';

export default function Resume() {
  return (
    <section id="resume" className="py-24 md:py-32 border-t border-white/[0.08] relative bg-transparent overflow-hidden">
      {/* Huge Section Background Title with Clipped Light Sweep */}
      <SectionWatermark text="RESUME" theme="blue-cyan" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Strong Editorial Resume Block */}
        <div className="rounded-3xl bg-gradient-to-br from-[#0E1017] via-[#11131A] to-[#0E1017] border border-white/[0.12] p-8 sm:p-14 text-left relative overflow-hidden shadow-2xl">
          
          {/* Subtle Aurora Ambient Radial Glow */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#4F7CFF]/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#8B5CF6]/10 rounded-full blur-[120px] pointer-events-none" />

          {/* Top Telemetry Tag */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
            <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE] tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-pulse" />
              <span>10 / OFFICIAL RESUME</span>
            </div>

            <div className="flex items-center gap-3 text-[11px] font-mono text-[#A1A1AA]">
              <span className="inline-flex items-center gap-1 text-[#2DD4A8]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>VERIFIED RECORD</span>
              </span>
              <span>•</span>
              <span>PDF FORMAT</span>
            </div>
          </div>

          <div className="relative z-10 max-w-3xl space-y-6 pt-6">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#F5F5F5] tracking-tight leading-tight">
              Ready to engineer<br />
              resilient security?
            </h2>

            <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-2xl">
              Download my complete technical curriculum vitae covering SOC telemetry investigations, blue-team defensive software engineering, and industry credentials.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <MagneticButton
                href={profile.ctas.resume.href}
                download="resume.pdf"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-white text-[#07070A] font-bold text-sm hover:bg-[#E4E4E7] transition-all shadow-xl shadow-white/10 group cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#07070A] group-hover:translate-y-0.5 transition-transform" />
                <span>DOWNLOAD RESUME (PDF)</span>
              </MagneticButton>

              <MagneticButton
                href={profile.ctas.resume.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.06] text-[#F5F5F5] font-semibold text-sm border border-white/[0.1] hover:bg-white/[0.12] transition-all cursor-pointer"
              >
                <span>VIEW IN BROWSER</span>
                <ArrowUpRight className="w-4 h-4 text-[#A1A1AA]" />
              </MagneticButton>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
