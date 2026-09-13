import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ArrowRight, BookOpen, Terminal } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projects } from '../data/projects';
import Modal from './Modal';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeIndex, setActiveIndex] = useState(1);

  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      // Dynamically calculate the horizontal distance based on actual content width
      const getScrollDistance = () => track.scrollWidth - window.innerWidth + 140;

      const anim = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          id: "projects-horizontal",
          trigger: section,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${getScrollDistance()}`,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const total = projects.length;
            const current = Math.min(Math.floor(self.progress * total) + 1, total);
            setActiveIndex(current);
            if (self.progress > 0.04) {
              setHasScrolled(true);
            }
          },
        },
      });

      return () => {
        anim.scrollTrigger?.kill();
        anim.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  const scrollToProject = (index) => {
    const st = ScrollTrigger.getById("projects-horizontal");
    if (st) {
      const ratio = index / Math.max(projects.length - 1, 1);
      const targetY = st.start + ratio * (st.end - st.start);
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  return (
    <section 
      id="projects" 
      ref={sectionRef} 
      className="relative bg-[#07070A] border-t border-white/[0.08] lg:h-screen lg:flex lg:flex-col lg:justify-between py-20 lg:py-12 overflow-hidden"
    >
      {/* Huge Low-Opacity Watermark Depth Layer (Point 21) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden opacity-[0.03]">
        <span className="text-[22vw] font-extrabold font-mono tracking-tighter text-white whitespace-nowrap">
          PROJECTS
        </span>
      </div>

      {/* Subtle Aurora Ambient Glow */}
      <div className="absolute -top-40 left-1/4 w-96 h-96 bg-[#4F7CFF]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 right-1/4 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Header Bar inside section */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 shrink-0 mb-6 lg:mb-4 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.06] pb-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE] tracking-widest uppercase mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-pulse" />
              <span>02 / REAL-TIME PROJECTS</span>
              <span className="text-white/20">•</span>
              <span className="text-[#A1A1AA]">MY REAL-TIME PROJECTS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F5F5F5] tracking-tight">
              Engineered systems &amp; defensive tooling.
            </h2>
          </div>

          {/* Desktop Progress Tracker & Quick Nav (Point 4: 01 ━━━━━━━ 04) */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-3 font-mono text-xs text-[#A1A1AA]">
              <span className="text-[#F5F5F5] font-bold text-sm">
                {String(activeIndex).padStart(2, '0')}
              </span>
              <div className="w-24 sm:w-32 h-[3px] bg-white/10 rounded-full overflow-hidden relative">
                <div 
                  className="h-full bg-gradient-to-r from-[#4F7CFF] via-[#22D3EE] to-[#8B5CF6] transition-all duration-200"
                  style={{ width: `${(activeIndex / projects.length) * 100}%` }}
                />
              </div>
              <span>{String(projects.length).padStart(2, '0')}</span>
            </div>

            {/* Step Progress Indicators */}
            <div className="flex items-center gap-1.5">
              {projects.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => scrollToProject(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIndex === idx + 1
                      ? 'w-8 bg-[#4F7CFF]'
                      : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Scroll to project ${idx + 1}`}
                />
              ))}
            </div>

            {/* Fading Scroll Label (Point 4) */}
            <div className={`text-[11px] font-mono pl-3 border-l border-white/10 transition-all duration-500 flex items-center gap-1.5 ${
              hasScrolled ? 'text-[#71717A] opacity-40' : 'text-[#22D3EE] opacity-100'
            }`}>
              <span>SCROLL TO EXPLORE</span>
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Cards Rail / Track */}
      <div className="w-full relative flex-1 flex items-center overflow-hidden lg:pl-12">
        <div
          ref={trackRef}
          className="flex lg:flex-nowrap overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none gap-6 sm:gap-8 px-4 sm:px-6 lg:px-8 pb-4 lg:pb-0 scrollbar-none items-stretch"
        >
          {projects.map((project, idx) => (
            <div
              key={project.id}
              className="w-[88vw] sm:w-[75vw] lg:w-[840px] shrink-0 snap-center rounded-2xl bg-[#0E1017]/90 border border-white/[0.08] hover:border-[#4F7CFF]/40 transition-all duration-300 backdrop-blur-xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative group text-left"
            >
              {/* Subtle top card accent bar */}
              <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-[#4F7CFF]/30 to-transparent" />

              {/* Card Meta Bar */}
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/[0.06]">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-[#4F7CFF] px-2.5 py-0.5 rounded bg-[#4F7CFF]/10 border border-[#4F7CFF]/20">
                    PROJECT // {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xs font-mono text-[#71717A]">
                    {project.date}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {project.featured && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-white/[0.05] text-[#A1A1AA] border border-white/[0.08]">
                      FEATURED
                    </span>
                  )}
                  {project.live ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium text-[#2DD4A8] bg-[#2DD4A8]/10 border border-[#2DD4A8]/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4A8] animate-pulse" />
                      LIVE SYSTEM
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono text-[#A1A1AA] bg-white/[0.03] border border-white/[0.06]">
                      STANDALONE REPO
                    </span>
                  )}
                </div>
              </div>

              {/* Main Card Content Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 my-5 flex-1 items-center">
                {/* Visual Preview (5 cols) */}
                <div className="md:col-span-5 relative aspect-[16/10] rounded-xl overflow-hidden bg-[#07070A] border border-white/[0.08] group/img">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = '/images/projects/soc-siem.svg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07070A]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2 left-2 right-2 text-[10px] font-mono text-[#A1A1AA] truncate bg-[#0E1017]/80 backdrop-blur-md px-2 py-1 rounded border border-white/[0.06]">
                    sys_id: {project.id}
                  </div>
                </div>

                {/* Details & Architecture (7 cols) */}
                <div className="md:col-span-7 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#F5F5F5] group-hover:text-[#4F7CFF] transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Core Architecture Problem & Solution Preview */}
                  <div className="p-3 rounded-xl bg-[#07070A]/60 border border-white/[0.04] space-y-1.5">
                    <div className="text-[10px] font-mono text-[#22D3EE] uppercase tracking-wider flex items-center gap-1.5">
                      <Terminal className="w-3 h-3" />
                      <span>ARCHITECTURAL SOLUTION</span>
                    </div>
                    <p className="text-xs text-[#E4E4E7] line-clamp-2 leading-relaxed">
                      {project.solution}
                    </p>
                  </div>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.slice(0, 5).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded text-[11px] font-mono text-[#A1A1AA] bg-white/[0.03] border border-white/[0.06]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-mono text-[#71717A]">
                        +{project.technologies.length - 5}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Action Links */}
              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between flex-wrap gap-3">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono font-medium text-white border border-white/[0.08] transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#22D3EE]" />
                  <span>DEEP CASE STUDY</span>
                </button>

                <div className="flex items-center gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A1A1AA] hover:text-white px-3 py-1.5 rounded-lg hover:bg-white/[0.04] transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>CODE</span>
                      <ArrowUpRight className="w-3 h-3 text-[#71717A]" />
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-white bg-[#4F7CFF] hover:bg-[#3D68EC] px-4 py-1.5 rounded-lg transition-colors shadow-lg shadow-[#4F7CFF]/20"
                    >
                      <span>LIVE DEMO</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar: Mobile swipe indicator & Desktop hint */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 shrink-0 mt-4">
        <div className="flex items-center justify-between text-xs font-mono text-[#71717A]">
          <div className="lg:hidden flex items-center gap-2">
            <span>SWIPE HORIZONTALLY TO EXPLORE</span>
            <ArrowRight className="w-3 h-3" />
          </div>
          <div className="hidden lg:flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#2DD4A8]" />
            <span>CONTINUOUS TELEMETRY • PINNED SHOWCASE</span>
          </div>
          <div>
            <span>AUTONOMOUS WIDTH CALCULATION ACTIVE</span>
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <Modal
          isOpen={Boolean(selectedProject)}
          onClose={() => setSelectedProject(null)}
          title={`CASE STUDY // ${selectedProject.title}`}
        >
          <div className="space-y-5 text-sm text-[#A1A1AA]">
            <div className="rounded-xl overflow-hidden border border-white/[0.08]">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-56 object-cover"
              />
            </div>
            
            <p className="text-base text-[#F5F5F5] leading-relaxed">
              {selectedProject.description}
            </p>

            <div className="p-4 rounded-xl bg-[#11131A] border border-white/[0.06] space-y-1">
              <div className="text-xs font-mono text-[#22D3EE] uppercase tracking-wider">
                PROBLEM STATEMENT
              </div>
              <p className="text-xs text-[#F5F5F5] leading-relaxed">
                {selectedProject.problemStatement}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#11131A] border border-white/[0.06] space-y-1">
              <div className="text-xs font-mono text-[#4F7CFF] uppercase tracking-wider">
                ARCHITECTED SOLUTION
              </div>
              <p className="text-xs text-[#F5F5F5] leading-relaxed">
                {selectedProject.solution}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#11131A] border border-white/[0.06] space-y-1">
              <div className="text-xs font-mono text-[#2DD4A8] uppercase tracking-wider">
                CYBERSECURITY RELEVANCE &amp; VALUE
              </div>
              <p className="text-xs text-[#F5F5F5] leading-relaxed">
                {selectedProject.cybersecurityRelevance}
              </p>
            </div>

            <div className="pt-2 flex items-center gap-3">
              {selectedProject.live && (
                <a
                  href={selectedProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-[#4F7CFF] text-white font-mono text-xs font-medium flex items-center gap-2 hover:bg-[#3D68EC] transition"
                >
                  <span>Open Live Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              {selectedProject.github && (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white/[0.06] text-white font-mono text-xs font-medium flex items-center gap-2 hover:bg-white/[0.12] transition"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub Repo</span>
                </a>
              )}
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
