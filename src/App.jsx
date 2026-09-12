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

function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F5F5F5] relative selection:bg-[#4F7CFF]/20 selection:text-[#4F7CFF]">
      {/* Subtle Top Scroll Progress & Back to Top */}
      <ScrollProgress />

      {/* Floating Pill Navbar */}
      <Navbar />

      <main>
        {/* Hero Section with Information Strip */}
        <Hero />

        {/* 01 — About Me */}
        <About />

        {/* 02 — Selected Projects (Featured + Secondary) */}
        <Projects />

        {/* 03 — Security Labs (Hybrid Table/Grid) */}
        <Labs />

        {/* 04 — Skills & Proficiencies */}
        <Skills />

        {/* 05 — Certifications & Accreditations */}
        <Certifications />

        {/* 06 — Professional Experience */}
        <Experience />

        {/* 07 — Education */}
        <Education />

        {/* 08 — Achievements & Honors */}
        <Achievements />

        {/* 09 — Official Resume Block */}
        <Resume />

        {/* 10 — Contact Block */}
        <Contact />
      </main>

      {/* Minimal Footer */}
      <Footer />
    </div>
  );
}

export default App;
