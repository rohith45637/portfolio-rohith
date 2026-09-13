import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { profile } from '../data/profile';
import MagneticButton from './MagneticButton';

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });
  const [isLoaded, setIsLoaded] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 20);

    const handleMouseMove = (e) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section 
      ref={heroRef}
      className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden subtle-grid"
    >
      {/* 1. Desktop Mouse-Following Ambient Radial Spotlight */}
      <div 
        className="hidden md:block pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full transition-transform duration-75 ease-out"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          background: 'radial-gradient(circle, rgba(79, 124, 255, 0.08) 0%, rgba(139, 92, 246, 0.04) 45%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* 2. Ambient Blurred Aurora Lights */}
      <div className="aurora-bg -top-20 -right-20 w-[500px] h-[500px] bg-[#4F7CFF]" />
      <div className="aurora-bg bottom-0 -left-20 w-[450px] h-[450px] bg-[#22D3EE]" />
      <div className="aurora-bg top-1/2 left-1/3 w-[350px] h-[350px] bg-[#8B5CF6]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Staggered Editorial Typography & CTAs (7 cols) */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Step 1: Small Label with Live Pulsing Status */}
            <div className={`flex flex-wrap items-center gap-2.5 transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2DD4A8] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2DD4A8]"></span>
              </span>
              <span className="text-xs font-mono tracking-widest text-[#22D3EE] uppercase font-bold">
                ROHITH — CYBERSECURITY ENGINEER
              </span>
              <span className="text-white/20">•</span>
              <span className="text-[11px] font-mono text-[#A1A1AA] uppercase">
                BE CYBER SECURITY STUDENT
              </span>
            </div>

            {/* Step 2: Line-by-Line Staggered Editorial Headline */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-[#F5F5F5] tracking-tight leading-[1.05]">
              <span className="block overflow-hidden pb-1">
                <span className={`block transition-transform duration-700 delay-100 ${
                  isLoaded ? 'translate-y-0' : 'translate-y-full'
                }`}>
                  ENGINEERING SECURE
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className={`block text-transparent bg-clip-text bg-gradient-to-r from-[#4F7CFF] via-[#22D3EE] to-[#8B5CF6] transition-transform duration-700 delay-200 ${
                  isLoaded ? 'translate-y-0' : 'translate-y-full'
                }`}>
                  DIGITAL SYSTEMS.
                </span>
              </span>
            </h1>

            {/* Step 3: Subtitle / Narrative */}
            <p className={`text-base sm:text-lg text-[#A1A1AA] max-w-xl leading-relaxed transition-all duration-700 delay-300 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}>
              {profile.heroDescription}
            </p>

            {/* Sub-discipline strip as specified: Projects • Security • SOC • Labs */}
            <div className={`flex flex-wrap items-center gap-2 text-xs font-mono transition-all duration-700 delay-400 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}>
              <span className="px-3 py-1 rounded-full bg-[#11131A] border border-white/[0.08] text-[#F5F5F5] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4F7CFF]" />
                Projects
              </span>
              <span className="text-white/20">•</span>
              <span className="px-3 py-1 rounded-full bg-[#11131A] border border-white/[0.08] text-[#F5F5F5] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]" />
                Security
              </span>
              <span className="text-white/20">•</span>
              <span className="px-3 py-1 rounded-full bg-[#11131A] border border-white/[0.08] text-[#F5F5F5] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />
                SOC Triage
              </span>
              <span className="text-white/20">•</span>
              <span className="px-3 py-1 rounded-full bg-[#11131A] border border-white/[0.08] text-[#F5F5F5] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4A8]" />
                Practical Labs
              </span>
            </div>

            {/* Step 4: Magnetic Desktop CTAs */}
            <div className={`flex flex-wrap items-center gap-4 pt-2 transition-all duration-700 delay-500 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}>
              <MagneticButton
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#4F7CFF] text-white font-mono font-semibold text-xs tracking-wider uppercase hover:bg-[#3D68EC] hover:shadow-[0_8px_25px_rgba(79,124,255,0.4)] active:translate-y-[0px] transition-all cursor-pointer group"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </MagneticButton>

              <MagneticButton
                href="/resume.pdf"
                download="resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#11131A] border border-white/[0.1] text-[#F5F5F5] font-mono font-medium text-xs tracking-wider uppercase hover:bg-white/[0.06] hover:border-white/[0.2] transition-all cursor-pointer"
              >
                <span>DOWNLOAD RESUME</span>
                <ArrowRight className="w-4 h-4 text-[#A1A1AA]" />
              </MagneticButton>
            </div>

          </div>

          {/* Right Column: Layered Profile Frame with Natural Color Portrait & Telemetry (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className={`relative w-full max-w-md transition-all duration-1000 delay-500 ${
              isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}>
              
              {/* Profile Card Container */}
              <div className="relative rounded-2xl bg-[#11131A] border border-white/[0.14] p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden group">
                
                {/* Image Container with Natural Color Portrait */}
                <div className="relative rounded-xl overflow-hidden bg-[#07070A] aspect-[4/5]">
                  <img
                    src={profile.avatar}
                    alt={`${profile.name} - Cybersecurity Engineer`}
                    className={`w-full h-full object-cover object-top transition-transform duration-1000 ease-out ${
                      isLoaded ? 'scale-100' : 'scale-105'
                    } group-hover:scale-105`}
                    onError={(e) => {
                      e.target.src = '/images/profile/placeholder-avatar.svg';
                    }}
                  />
                  
                  {/* Sliding Mask Overlay for Entrance Reveal */}
                  <div className={`absolute inset-0 bg-[#0E1017] transition-transform duration-1000 ease-in-out pointer-events-none ${
                    isLoaded ? 'translate-y-full' : 'translate-y-0'
                  }`} />

                  {/* Subtle Inner Gradient Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#11131A] via-transparent to-transparent opacity-60 pointer-events-none" />

                  {/* Top Floating Status Badge */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-[#07070A]/85 text-[#2DD4A8] border border-[#2DD4A8]/30 backdrop-blur-md flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4A8] animate-pulse" />
                      SYS_SECURE // AUTH_OK
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-[#07070A]/85 text-[#A1A1AA] border border-white/[0.1] backdrop-blur-md">
                      ROHITH
                    </span>
                  </div>
                </div>

                {/* Bottom Technical Indicators */}
                <div className="mt-3 px-2 py-1.5 flex items-center justify-between text-[11px] font-mono text-[#A1A1AA] border-t border-white/[0.08]">
                  <div>
                    <span className="text-[#4F7CFF]">01 /</span> CYBERSECURITY
                  </div>
                  <div>
                    <span className="text-[#22D3EE]">02 /</span> FULL_STACK
                  </div>
                  <div>
                    <span className="text-[#8B5CF6]">03 /</span> DEFENSE
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Horizontal Information Strip Immediately Below Hero */}
        <div className="mt-20 pt-8 border-t border-white/[0.08]">
          <div className="flex flex-wrap items-center justify-between gap-y-4 text-xs font-mono tracking-wider text-[#A1A1AA] uppercase">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4F7CFF]" />
              <span>CYBERSECURITY</span>
            </div>
            <span className="hidden md:inline text-white/20">—</span>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]" />
              <span>SOFTWARE ARCHITECTURE</span>
            </div>
            <span className="hidden md:inline text-white/20">—</span>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />
              <span>SOC &amp; THREAT DETECTION</span>
            </div>
            <span className="hidden md:inline text-white/20">—</span>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4A8]" />
              <span>PRACTICAL SECURITY LABS</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
