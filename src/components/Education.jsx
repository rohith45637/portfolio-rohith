import React from 'react';
import { 
  GraduationCap, 
  Calendar, 
  BookOpen, 
  Award, 
  CheckCircle2 
} from 'lucide-react';
import { education } from '../data/education';

export default function Education() {
  return (
    <section id="education" className="py-24 relative border-t border-slate-800/80 bg-[#070A10]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 text-[#A78BFA] text-xs font-mono font-medium mb-3">
            <span>07</span>
            <span>//</span>
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education
          </h2>
          <p className="mt-2 text-base text-slate-400 max-w-2xl">
            Formal computer science degrees, foundational coursework in networks, systems architecture, and information security.
          </p>
        </div>

        {/* Education Cards */}
        <div className="space-y-6 max-w-4xl mx-auto text-left">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="cyber-card p-6 sm:p-8 hover:border-[#00F0FF]/40 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#00F0FF] mb-1">
                    <GraduationCap className="w-4 h-4" />
                    <span>DEGREE CANDIDACY</span>
                  </div>
                  <h3 className="text-xl font-bold text-white leading-tight">
                    {edu.degree}
                  </h3>
                  <div className="text-sm font-semibold text-[#38BDF8] mt-1">
                    {edu.specialization}
                  </div>
                  <div className="text-sm text-slate-300 font-mono mt-1">
                    {edu.institution} — {edu.location}
                  </div>
                </div>

                <div className="flex flex-col sm:items-end gap-2 shrink-0">
                  <span className="px-3 py-1 rounded-md text-xs font-mono bg-[#0D1424] text-slate-200 border border-slate-700 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#00F0FF]" />
                    {edu.duration}
                  </span>
                  {edu.grade && (
                    <span className="px-3 py-1 rounded-md text-xs font-mono font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      {edu.grade}
                    </span>
                  )}
                </div>
              </div>

              {/* Coursework */}
              <div className="mt-5">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#00F0FF]" /> Relevant Academic Coursework
                </h4>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((course, cIdx) => (
                    <span
                      key={cIdx}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#070A10] text-slate-300 border border-slate-800"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Academic Honors / Achievements */}
              {edu.achievements && edu.achievements.length > 0 && (
                <div className="mt-5 pt-4 border-t border-slate-800 space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5" /> Academic Recognitions:
                  </h4>
                  {edu.achievements.map((ach, aIdx) => (
                    <div key={aIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 font-mono">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
