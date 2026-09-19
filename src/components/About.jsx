import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, Terminal, BookOpen, Compass } from 'lucide-react';
import { profile } from '../data/profile';
import SectionWatermark from './SectionWatermark';

const chapters = [
  {
    id: "who-i-am",
    title: "WHO I AM",
    subtitle: "Engineering mindset grounded in defensive security.",
    icon: ShieldCheck,
    content: profile.about.bioParagraphs[0],
  },
  {
    id: "what-i-do",
    title: "WHAT I DO",
    subtitle: "Blue team triage, telemetry pipelines, and protocol dissection.",
    icon: Terminal,
    content: profile.about.bioParagraphs[1],
  },
  {
    id: "what-im-learning",
    title: "WHAT I'M LEARNING",
    subtitle: "Continuous defensive research and cloud threat modeling.",
    icon: BookOpen,
    list: profile.about.currentLearning,
  },
  {
    id: "my-goal",
    title: "MY GOAL",
    subtitle: "Safeguarding critical infrastructure with high-velocity detection.",
    icon: Compass,
    content: profile.about.careerObjective,
  }
];

export default function About() {
  const [activeChapter, setActiveChapter] = useState(0);
  const chapterRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      chapterRefs.current.forEach((ref, index) => {
        if (ref) {
          const rect = ref.getBoundingClientRect();
          if (rect.top <= 320 && rect.bottom >= 180) {
            setActiveChapter(index);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="about" className="py-28 md:py-36 border-t border-white/[0.08] relative overflow-hidden">
      {/* Huge Section Background Title with Clipped Light Sweep */}
      <SectionWatermark text="ABOUT" theme="blue-cyan" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Sticky Storytelling Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 text-left">
          
          {/* Left Column: Sticky Heading & Progress Steps (4 cols) */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32 space-y-6">
              <div>
                <div className="text-xs font-mono text-[#22D3EE] tracking-widest uppercase mb-2">
                  01 / ABOUT ME
                </div>
                <h2 className="text-4xl sm:text-5xl font-extrabold text-[#F5F5F5] tracking-tight leading-tight">
                  Defending<br />
                  systems through<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4F7CFF] to-[#22D3EE]">
                    precision.
                  </span>
                </h2>
              </div>

              {/* Dynamic Interactive Step Navigator */}
              <div className="hidden lg:flex flex-col space-y-3 pt-4 border-t border-white/[0.08]">
                {chapters.map((chap, idx) => (
                  <div
                    key={chap.id}
                    className={`flex items-center gap-3 text-xs font-mono transition-all duration-300 ${
                      activeChapter === idx
                        ? 'text-white font-bold translate-x-2'
                        : 'text-[#71717A]'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full transition-colors ${
                      activeChapter === idx ? 'bg-[#4F7CFF]' : 'bg-white/10'
                    }`} />
                    <span>0{idx + 1} // {chap.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Chapters (8 cols) */}
          <div className="lg:col-span-8 space-y-12">
            {chapters.map((chap, idx) => {
              const IconComp = chap.icon;
              const isActive = activeChapter === idx;
              return (
                <div
                  key={chap.id}
                  ref={(el) => (chapterRefs.current[idx] = el)}
                  className={`surface-card p-8 transition-all duration-500 ${
                    isActive
                      ? 'border-[#4F7CFF]/40 shadow-xl shadow-[#4F7CFF]/5'
                      : 'border-white/[0.08] opacity-80'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2 rounded-lg transition-colors ${
                      isActive ? 'bg-[#4F7CFF]/20 text-[#4F7CFF]' : 'bg-[#181B24] text-[#A1A1AA]'
                    }`}>
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-[#71717A]">
                        0{idx + 1} // CHAPTER
                      </span>
                      <h3 className="text-xl font-bold text-[#F5F5F5]">
                        {chap.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs font-mono text-[#22D3EE] mb-4">
                    {chap.subtitle}
                  </p>

                  {chap.content && (
                    <p className="text-base text-[#A1A1AA] leading-relaxed">
                      {chap.content}
                    </p>
                  )}

                  {chap.list && (
                    <div className="space-y-2 pt-1">
                      {chap.list.map((item, lIdx) => (
                        <div key={lIdx} className="flex items-center gap-2.5 text-sm text-[#F5F5F5] font-mono">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#4F7CFF]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

        {/* Bottom Editorial Metadata Row */}
        <div className="mt-20 pt-8 border-t border-white/[0.08]">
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
