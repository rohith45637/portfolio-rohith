import React from 'react';
import { experiences } from '../data/experience';
import SectionWatermark from './SectionWatermark';

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 border-t border-white/[0.08] relative overflow-hidden">
      {/* Huge Section Background Title with Clipped Light Sweep */}
      <SectionWatermark text="EXPERIENCE" theme="blue-cyan" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-left mb-14">
          <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE] tracking-widest uppercase mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-pulse" />
            <span>07 / EXPERIENCE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F5F5F5] tracking-tight">
            Professional trajectory.
          </h2>
          <p className="mt-3 text-base text-[#A1A1AA] max-w-2xl">
            Practical internships, security analyst training, and hands-on laboratory infrastructure engineering.
          </p>
        </div>

        {/* Minimalist Thin Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l border-white/[0.1] space-y-12 text-left max-w-3xl">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative group">
              
              {/* Timeline Marker Dot */}
              <div className="absolute -left-[29px] sm:-left-[37px] top-1.5 w-3 h-3 rounded-full bg-[#111113] border border-white/[0.2] group-hover:border-[#4F7CFF] group-hover:bg-[#4F7CFF] transition-all" />

              <div className="space-y-3">
                {/* Year / Duration & Type */}
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-[#71717A]">
                    {exp.duration}
                  </span>
                  <span className="text-[11px] font-mono text-[#4F7CFF] uppercase">
                    {exp.type}
                  </span>
                </div>

                {/* Role & Organization */}
                <div>
                  <h3 className="text-xl font-bold text-[#F5F5F5]">
                    {exp.role}
                  </h3>
                  <div className="text-sm font-medium text-[#A1A1AA] mt-0.5">
                    {exp.organization} • {exp.location}
                  </div>
                </div>

                {/* Bulleted Points */}
                <ul className="space-y-1.5 pt-1 text-sm text-[#A1A1AA] leading-relaxed">
                  {exp.responsibilities.map((resp, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-2">
                      <span className="text-white/40 font-mono mt-0.5">—</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {exp.technologies.map((t, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#17171A] text-[#A1A1AA] border border-white/[0.04]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
