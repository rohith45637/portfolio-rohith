import React from 'react';
import { education } from '../data/education';
import SectionWatermark from './SectionWatermark';

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-24 border-t border-white/[0.08] relative overflow-hidden">
      {/* Huge Section Background Title with Clipped Light Sweep */}
      <SectionWatermark text="EDUCATION" theme="blue-violet" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-left mb-10">
          <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE] tracking-widest uppercase mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-pulse" />
            <span>08 / EDUCATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F5F5F5] tracking-tight">
            Academic foundation.
          </h2>
        </div>

        {/* Compact Education List */}
        <div className="space-y-6 max-w-3xl text-left">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="surface-card p-6 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="text-lg font-bold text-[#F5F5F5]">
                  {edu.degree}
                </h3>
                <span className="text-xs font-mono text-[#71717A]">
                  {edu.duration}
                </span>
              </div>

              <div className="text-sm text-[#A1A1AA]">
                {edu.institution} • {edu.location}
              </div>

              {edu.grade && (
                <div className="text-xs font-mono text-[#4F7CFF]">
                  {edu.grade}
                </div>
              )}

              {/* Coursework Tags */}
              <div className="pt-2 flex flex-wrap gap-1.5 border-t border-white/[0.06]">
                {edu.coursework.map((c, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#17171A] text-[#A1A1AA]">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
