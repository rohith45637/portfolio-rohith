import React from 'react';
import { skillCategories } from '../data/skills';

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 border-t border-white/[0.08] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-14">
          <div className="text-xs font-mono text-[#A1A1AA] tracking-widest uppercase mb-2">
            04 / SKILLS &amp; PROFICIENCIES
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F5F5F5] tracking-tight">
            Security disciplines &amp; tooling.
          </h2>
          <p className="mt-3 text-base text-[#A1A1AA] max-w-2xl">
            Practical competencies in defensive engineering, protocol inspection, automation scripting, and hardened environments.
          </p>
        </div>

        {/* Grouped Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {skillCategories.map((group, idx) => (
            <div
              key={idx}
              className="surface-card p-6 flex flex-col justify-between space-y-5"
            >
              <div>
                <div className="text-xs font-mono text-[#71717A] uppercase tracking-wider mb-1">
                  0{idx + 1} // DOMAIN
                </div>
                <h3 className="text-lg font-bold text-[#F5F5F5]">
                  {group.category}
                </h3>
                <p className="text-xs text-[#A1A1AA] mt-1">
                  {group.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.06]">
                {group.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#17171A] text-[#F5F5F5] border border-white/[0.06] hover:border-white/[0.2] transition-colors"
                  >
                    {skill.name}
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
