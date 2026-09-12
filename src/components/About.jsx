import React from 'react';
import { profile } from '../data/profile';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 border-t border-white/[0.08] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 text-left">
          
          {/* Left Column: Number & Large Heading (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <div className="text-xs font-mono text-[#A1A1AA] tracking-widest uppercase">
              01 / ABOUT ME
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F5F5F5] tracking-tight leading-tight">
              Defending<br className="hidden sm:inline" /> systems through precision.
            </h2>
          </div>

          {/* Right Column: 2-3 Clean Paragraphs (8 cols) */}
          <div className="lg:col-span-8 space-y-6 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
            {profile.about.bioParagraphs.map((para, idx) => (
              <p key={idx} className="text-slate-300">
                {para}
              </p>
            ))}

            <p className="text-slate-400 text-sm sm:text-base border-l-2 border-white/[0.1] pl-4 italic">
              "{profile.about.careerObjective}"
            </p>
          </div>

        </div>

        {/* Small Editorial Metadata Row */}
        <div className="mt-16 pt-8 border-t border-white/[0.08]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
            <div>
              <div className="text-xs font-mono text-[#71717A] uppercase tracking-wider">
                BASED IN
              </div>
              <div className="mt-1 text-sm font-medium text-[#F5F5F5]">
                {profile.metadata?.basedIn || "India"}
              </div>
            </div>

            <div>
              <div className="text-xs font-mono text-[#71717A] uppercase tracking-wider">
                FOCUS
              </div>
              <div className="mt-1 text-sm font-medium text-[#F5F5F5]">
                {profile.metadata?.focus || "Cybersecurity & Defense"}
              </div>
            </div>

            <div>
              <div className="text-xs font-mono text-[#71717A] uppercase tracking-wider">
                CURRENTLY
              </div>
              <div className="mt-1 text-sm font-medium text-[#F5F5F5]">
                {profile.metadata?.currently || "B.E. Cybersecurity"}
              </div>
            </div>

            <div>
              <div className="text-xs font-mono text-[#71717A] uppercase tracking-wider">
                INTERESTS
              </div>
              <div className="mt-1 text-sm font-medium text-[#F5F5F5]">
                {profile.metadata?.interests || "SOC / Security / Development"}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
