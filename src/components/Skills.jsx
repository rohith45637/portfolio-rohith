import React from 'react';
import { 
  Shield, 
  Terminal, 
  Code2, 
  Layers, 
  Server 
} from 'lucide-react';
import { skillCategories } from '../data/skills';

const iconMap = {
  Shield: Shield,
  Terminal: Terminal,
  Code2: Code2,
  Layers: Layers,
  Server: Server,
};

export default function Skills() {
  const getLevelBadge = (level) => {
    switch (level.toLowerCase()) {
      case 'primary focus':
        return 'bg-[#00F0FF]/15 border-[#00F0FF]/40 text-[#00F0FF]';
      case 'proficient':
        return 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400';
      case 'operational':
        return 'bg-purple-500/15 border-purple-500/40 text-purple-300';
      default:
        return 'bg-slate-800 border-slate-700 text-slate-300';
    }
  };

  return (
    <section id="skills" className="py-24 relative border-t border-slate-800/80 bg-[#070A10]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#10B981]/10 border border-[#10B981]/20 text-[#34D399] text-xs font-mono font-medium mb-3">
            <span>04</span>
            <span>//</span>
            <span>ARSENAL &amp; TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Cybersecurity Skills
          </h2>
          <p className="mt-2 text-base text-slate-400 max-w-2xl">
            Structured defensive disciplines, telemetry tooling, scripting capabilities, and infrastructure environments actively applied in practice.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {skillCategories.map((categoryGroup, idx) => {
            const IconComponent = iconMap[categoryGroup.iconName] || Shield;
            return (
              <div
                key={idx}
                className="cyber-card p-6 flex flex-col justify-between hover:border-[#00F0FF]/40 transition-all group"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 pb-4 border-b border-slate-800 mb-4">
                    <div className="p-2.5 rounded-lg bg-[#0E1626] border border-slate-800 group-hover:border-[#00F0FF]/50 transition-colors">
                      <IconComponent className="w-5 h-5 text-[#00F0FF]" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white group-hover:text-[#00F0FF] transition-colors">
                        {categoryGroup.category}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {categoryGroup.description}
                      </p>
                    </div>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-2.5">
                    {categoryGroup.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex items-center justify-between p-2 rounded-lg bg-[#080D18] border border-slate-800/80 hover:border-slate-700 transition"
                      >
                        <span className="text-xs font-mono text-slate-200">
                          {skill.name}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono border font-semibold ${getLevelBadge(skill.level)}`}>
                          {skill.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sub-status Indicator */}
                <div className="pt-4 mt-4 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>MODULE_ID // 0{idx + 1}</span>
                  <span className="text-emerald-400">VERIFIED</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
