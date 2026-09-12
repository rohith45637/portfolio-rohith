import React from 'react';
import { 
  Briefcase, 
  Calendar, 
  CheckCircle2, 
  Award 
} from 'lucide-react';
import { experiences } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative border-t border-slate-800/80 bg-[#070A10]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0A84FF]/10 border border-[#0A84FF]/20 text-[#38BDF8] text-xs font-mono font-medium mb-3">
            <span>06</span>
            <span>//</span>
            <span>OPERATIONAL TIMELINE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional Experience
          </h2>
          <p className="mt-2 text-base text-slate-400 max-w-2xl">
            Hands-on internships, laboratory engineering roles, and technical project implementations.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-800 space-y-12 text-left max-w-4xl mx-auto">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative group">
              
              {/* Timeline Marker Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#070A10] border-2 border-[#00F0FF] group-hover:bg-[#00F0FF] group-hover:scale-125 transition-all shadow-[0_0_10px_#00F0FF]" />

              <div className="cyber-card p-6 sm:p-7">
                {/* Header Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#00F0FF] transition-colors">
                      {exp.role}
                    </h3>
                    <div className="text-sm font-mono text-[#38BDF8] font-semibold mt-0.5">
                      {exp.organization}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-purple-950/30 text-purple-300 border border-purple-800/40">
                      {exp.type}
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#070A10] text-slate-300 border border-slate-700 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#00F0FF]" />
                      {exp.duration}
                    </span>
                  </div>
                </div>

                {/* Responsibilities */}
                <div className="mt-4 space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Core Security Responsibilities:
                  </h4>
                  <ul className="space-y-1.5">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2 text-sm text-slate-300">
                        <span className="text-[#00F0FF] font-mono mt-0.5">&gt;</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Measurable Achievements */}
                {exp.achievements && exp.achievements.length > 0 && (
                  <div className="mt-4 p-3.5 rounded-lg bg-emerald-950/20 border border-emerald-500/30 space-y-1.5">
                    <h4 className="text-xs font-mono uppercase font-bold text-emerald-400 flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5" /> Key Impact &amp; Deliverables:
                    </h4>
                    {exp.achievements.map((ach, aIdx) => (
                      <div key={aIdx} className="flex items-start gap-2 text-xs sm:text-sm text-emerald-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Technologies Footer */}
                <div className="mt-4 pt-3 border-t border-slate-800 flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800/60 text-slate-300 border border-slate-700/60"
                    >
                      {tech}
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
