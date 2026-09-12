import React from 'react';
import { 
  UserCheck, 
  Target, 
  BookOpen, 
  CheckCircle2, 
  Compass 
} from 'lucide-react';
import { profile } from '../data/profile';

export default function About() {
  return (
    <section id="about" className="py-24 relative border-t border-slate-800/80 bg-[#070A10]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#00F0FF]/10 border border-[#00F0FF]/20 text-[#00F0FF] text-xs font-mono font-medium mb-3">
            <span>01</span>
            <span>//</span>
            <span>DOSSIER &amp; BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About Me
          </h2>
          <p className="mt-2 text-base text-slate-400 max-w-2xl">
            {profile.about.subtitle}
          </p>
        </div>

        {/* Editable Statistics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {profile.stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl bg-[#0D1424] border border-slate-800 hover:border-[#00F0FF]/40 hover:shadow-[0_4px_20px_rgba(0,240,255,0.1)] transition-all group text-left"
            >
              <div className="text-3xl sm:text-4xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#0A84FF] group-hover:scale-105 transition-transform origin-left">
                {stat.value}
              </div>
              <div className="mt-2 text-sm font-semibold text-slate-200">
                {stat.label}
              </div>
              <div className="mt-1 text-xs text-slate-500 font-mono">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>

        {/* Narrative & Technical Focus Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 text-left">
          
          {/* Left: Detailed Bio (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="cyber-card p-6 sm:p-8 space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-[#00F0FF]" />
                Professional Profile
              </h3>
              
              {profile.about.bioParagraphs.map((para, idx) => (
                <p key={idx} className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  {para}
                </p>
              ))}

              <div className="pt-4 border-t border-slate-800">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#00F0FF] mb-3 flex items-center gap-2">
                  <Target className="w-4 h-4" /> Core Technical Focus
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {profile.about.technicalFocus.map((focus, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 font-mono">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{focus}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Career Objective & Learning Trajectory (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Career Objective Card */}
            <div className="cyber-card p-6">
              <div className="flex items-center gap-2 text-xs font-mono text-[#8B5CF6] uppercase tracking-wider mb-3">
                <Compass className="w-4 h-4" />
                <span>Strategic Target</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                Career Objective
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {profile.about.careerObjective}
              </p>
            </div>

            {/* Current Learning Trajectory */}
            <div className="cyber-card p-6">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider mb-3">
                <BookOpen className="w-4 h-4" />
                <span>Continuous Research</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Current Learning Areas
              </h3>
              <ul className="space-y-2.5">
                {profile.about.currentLearning.map((area, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
