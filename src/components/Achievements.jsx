import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { achievements } from '../data/achievements';
import SectionWatermark from './SectionWatermark';

export default function Achievements() {
  const [activeItem, setActiveItem] = useState(null);

  return (
    <section id="achievements" className="py-24 md:py-32 border-t border-white/[0.08] relative overflow-hidden">
      {/* Huge Section Background Title with Clipped Light Sweep */}
      <SectionWatermark text="ACHIEVEMENTS" theme="violet-magenta" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-left mb-14">
          <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE] tracking-widest uppercase mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-pulse" />
            <span>09 / ACHIEVEMENTS &amp; HONORS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F5F5F5] tracking-tight">
            Competitive honors &amp; milestones.
          </h2>
        </div>

        {/* Clean Numbered List */}
        <div className="divide-y divide-white/[0.08] text-left">
          {achievements.map((item, idx) => (
            <div
              key={item.id}
              onMouseEnter={() => setActiveItem(item.id)}
              onMouseLeave={() => setActiveItem(null)}
              className="py-6 group transition-colors cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                <div className="flex items-baseline gap-6">
                  <span className="text-xs font-mono text-[#71717A] group-hover:text-[#4F7CFF] transition-colors">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#F5F5F5] group-hover:text-white transition-colors">
                      {item.title}
                    </h3>
                    <div className="text-xs font-mono text-[#71717A] mt-0.5">
                      {item.issuer} • {item.category}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 pl-10 md:pl-0">
                  {item.badge && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono text-white/80 bg-white/[0.06] border border-white/[0.08]">
                      {item.badge}
                    </span>
                  )}
                  <span className="text-xs font-mono text-[#71717A]">
                    {item.date}
                  </span>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#A1A1AA] hover:text-white"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Reveal Details on Hover or Active */}
              {activeItem === item.id && (
                <div className="mt-3 pl-10 text-xs text-[#A1A1AA] max-w-2xl leading-relaxed animate-fadeIn">
                  {item.description}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
