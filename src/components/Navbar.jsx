import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Internships', href: '#internships' },
  { label: 'Labs', href: '#labs' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = navItems.map(item => item.href.substring(1));
      const current = sections.find(section => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 200 && rect.bottom >= 200;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6">
      <header className={`max-w-5xl mx-auto h-16 rounded-full ${
        isScrolled ? 'bg-[#0E1017]/95 shadow-2xl border-white/[0.14]' : 'bg-[#0E1017]/80 border-white/[0.08]'
      } backdrop-blur-xl px-4 sm:px-6 flex items-center justify-between shadow-lg shadow-black/40 transition-all duration-300`}>
        
        {/* Typographic Monogram Logo */}
        <a
          href="#"
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <span className="font-mono text-sm sm:text-base font-extrabold tracking-wider text-white group-hover:text-[#4F7CFF] transition-colors">
            {profile.initials || "ROHITH"}
          </span>
          <span className="hidden sm:inline-block text-[11px] font-mono text-[#22D3EE] border-l border-white/[0.12] pl-2.5 font-semibold tracking-wider">
            CYBERSECURITY
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main Navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`text-xs font-medium tracking-wide transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA Button */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="/resume.pdf"
            download="resume.pdf"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] transition-all"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#A1A1AA]" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-full text-[#A1A1AA] hover:text-white hover:bg-white/[0.06] transition focus:outline-none"
          aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 max-w-5xl mx-auto rounded-2xl bg-[#111113]/95 backdrop-blur-xl border border-white/[0.08] p-4 shadow-2xl animate-fadeIn">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm text-[#A1A1AA] hover:text-white hover:bg-white/[0.04] transition"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 border-t border-white/[0.08]">
              <a
                href="/resume.pdf"
                download="resume.pdf"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-mono text-white bg-white/[0.06]"
              >
                <span>Download Resume</span>
                <ArrowUpRight className="w-4 h-4 text-[#4F7CFF]" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
