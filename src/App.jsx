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
    <div className="min-h-screen bg-[#070A10] text-[#F1F5F9] relative selection:bg-[#00F0FF]/20 selection:text-[#00F0FF]">
      {/* Dynamic Telemetry Scroll Progress & Back to Top */}
      <ScrollProgress />

      {/* Sticky Cybersecurity HUD Navbar */}
      <Navbar />

      <main>
        {/* Hero / Landing Section */}
        <Hero />

        {/* 01 — About Me */}
        <About />

        {/* 02 — Real-Time Projects */}
        <Projects />

        {/* 03 — Cybersecurity Labs */}
        <Labs />

        {/* 04 — Skills */}
        <Skills />

        {/* 05 — Certifications */}
        <Certifications />

        {/* 06 — Experience */}
        <Experience />

        {/* 07 — Education */}
        <Education />

        {/* 08 — Achievements */}
        <Achievements />

        {/* 09 — Resume */}
        <Resume />

        {/* 10 — Contact */}
        <Contact />
      </main>

      {/* Professional Footer */}
      <Footer />
    </div>
  );
}

export default App;

