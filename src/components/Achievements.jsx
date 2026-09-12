import React from 'react';
import { 
  Trophy, 
  ExternalLink, 
  Calendar 
} from 'lucide-react';
import { achievements } from '../data/achievements';

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative border-t border-slate-800/80 bg-[#070A10]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#F59E0B]/10 border border-[#F59E0B]/20 text-[#FBBF24] text-xs font-mono font-medium mb-3">
            <span>08</span>
            <span>//</span>
            <span>HONORS &amp; COMPETITIVE RECORD</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Achievements &amp; CTFs
          </h2>
          <p className="mt-2 text-base text-slate-400 max-w-2xl">
            Competitive capture-the-flag hackathons, security challenge rankings, open-source milestones, and technical speaking engagements.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {achievements.map((item) => (
            <div
              key={item.id}
              className="cyber-card p-6 flex flex-col justify-between hover:border-[#F59E0B]/40 transition-all group"
            >
              <div>
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-[#141C2E] border border-slate-700 text-[#F59E0B]">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-[#00F0FF] uppercase">
                        {item.category}
                      </span>
                      <h3 className="text-lg font-bold text-white group-hover:text-[#FBBF24] transition-colors leading-snug">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {item.badge && (
                    <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 shrink-0">
                      {item.badge}
                    </span>
                  )}
                </div>

                <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-4 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>Issued by: <strong className="text-slate-200">{item.issuer}</strong></span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    {item.date}
                  </span>
                </div>
              </div>

              {item.link && (
                <div className="mt-4 pt-3 border-t border-slate-800 flex justify-end">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[#00F0FF] hover:underline"
                  >
                    <span>Verify Placement</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
