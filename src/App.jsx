import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Internships from './components/Internships';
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

      <main className="relative z-10">
        {/* Hero Section with Information Strip */}
        <Hero />

        {/* Continuous Technical Ticker Marquee */}
        <Marquee />

        {/* 01 — About Me (Sticky storytelling chapter view) */}
        <About />

        {/* Section Transition Typography: ABOUT -> PROJECTS */}
        <div className="py-12 sm:py-16 text-center relative overflow-hidden select-none pointer-events-none border-t border-white/[0.04]">
          <span className="text-4xl sm:text-6xl md:text-8xl font-black font-mono tracking-widest text-white/[0.04] uppercase">
            SELECTED WORK
          </span>
        </div>

        {/* 02 — Real-Time Projects (Pinned horizontal showcase) */}
        <Projects />

        {/* 03 — Internships (Practical Training & Cybersecurity Experience) */}
        <Internships />

        {/* High-Impact Philosophy Statement */}
        <Statement 
          primary="SECURITY IS NOT A FEATURE." 
          secondary="IT IS THE FOUNDATIONAL ARCHITECTURE." 
        />

        {/* 04 — Security Labs (Interactive 3D Tilt Cards & Telemetry) */}
        <Labs />

        {/* 05 — Skills & Proficiencies (Interactive Tool Inspector HUD) */}
        <Skills />

        {/* Reverse Technical Ticker Marquee */}
        <Marquee reverse={true} />

        {/* 06 — Certifications & Accreditations (Premium Gallery & Lightbox) */}
        <Certifications />

        {/* Second Scroll-Reveal Typography Statement */}
        <Statement 
          primary="LEARN. BUILD. SECURE. REPEAT." 
          secondary="CONTINUOUS DEFENSIVE ENGINEERING & TELEMETRY RESEARCH." 
        />

        {/* 07 — Professional Experience */}
        <Experience />

        {/* 08 — Academic Foundation */}
        <Education />

        {/* 09 — Achievements & Honors */}
        <Achievements />

        {/* 10 — Official Resume Block with Magnetic CTAs */}
        <Resume />

        {/* 11 — Contact Block */}
        <Contact />
      </main>

      {/* Minimal Footer */}
      <Footer />
    </div>
  );
}

export default App;
