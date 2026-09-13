import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Labs from './components/Labs';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Experience from './components/Experience';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import Marquee from './components/Marquee';
import Statement from './components/Statement';

function App() {
  return (
    <div className="min-h-screen bg-[#07070A] text-[#F5F5F5] relative selection:bg-[#4F7CFF]/20 selection:text-[#4F7CFF]">
      {/* Subtle Top Scroll Progress & Back to Top */}
      <ScrollProgress />

      {/* Floating Pill Navbar */}
      <Navbar />

      <main>
        {/* Hero Section with Information Strip */}
        <Hero />

        {/* Continuous Technical Ticker Marquee */}
        <Marquee />

        {/* 01 — About Me (Sticky storytelling chapter view) */}
        <About />

        {/* Section Transition Typography: ABOUT -> PROJECTS (Point 7) */}
        <div className="py-12 sm:py-16 text-center relative overflow-hidden select-none pointer-events-none border-t border-white/[0.04]">
          <span className="text-4xl sm:text-6xl md:text-8xl font-black font-mono tracking-widest text-white/[0.04] uppercase">
            SELECTED WORK
          </span>
        </div>

        {/* 02 — Real-Time Projects (Pinned horizontal showcase) */}
        <Projects />

        {/* High-Impact Philosophy Statement (Point 20) */}
        <Statement 
          primary="SECURITY IS NOT A FEATURE." 
          secondary="IT IS THE FOUNDATIONAL ARCHITECTURE." 
        />

        {/* 03 — Security Labs (Interactive 3D Tilt Cards & Telemetry) */}
        <Labs />

        {/* 04 — Skills & Proficiencies (Interactive Tool Inspector HUD) */}
        <Skills />

        {/* Reverse Technical Ticker Marquee (Point 18) */}
        <Marquee reverse={true} />

        {/* 05 — Certifications & Accreditations (Premium Gallery & Lightbox) */}
        <Certifications />

        {/* Second Scroll-Reveal Typography Statement (Point 20) */}
        <Statement 
          primary="LEARN. BUILD. SECURE. REPEAT." 
          secondary="CONTINUOUS DEFENSIVE ENGINEERING & TELEMETRY RESEARCH." 
        />

        {/* 06 — Professional Experience */}
        <Experience />

        {/* Academic Foundation & Achievements */}
        <Education />
        <Achievements />

        {/* Official Resume Block with Magnetic CTAs */}
        <Resume />

        {/* 07 — Contact Block */}
        <Contact />
      </main>

      {/* Minimal Footer */}
      <Footer />
    </div>
  );
}

export default App;
