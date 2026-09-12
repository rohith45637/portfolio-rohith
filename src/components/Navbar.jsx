import React, { useState, useEffect } from 'react';
import { Shield, Menu, X, FileText, Terminal } from 'lucide-react';
import { profile } from '../data/profile';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Labs', href: '#labs' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Resume', href: '#resume' },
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
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#070A10]/85 backdrop-blur-md border-b border-slate-800/80 shadow-lg shadow-black/40 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Logo */}
        <a
          href="#"
          className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-[#00F0FF] rounded-lg p-1"
        >
          <div className="relative p-2 rounded-lg bg-[#0E1626] border border-[#00F0FF]/30 group-hover:border-[#00F0FF] transition-all duration-300">
            <Shield className="w-5 h-5 text-[#00F0FF] group-hover:scale-110 transition-transform" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#10B981] animate-ping" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#10B981]" />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-mono text-sm font-bold tracking-wider text-white group-hover:text-[#00F0FF] transition-colors">
              {profile.name}
            </span>
            <span className="text-[10px] font-mono text-[#00F0FF]/80 tracking-widest uppercase">
              SEC_OPS // PORTFOLIO
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1.5" aria-label="Main Navigation">
          {navItems.map((item, idx) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 text-xs font-mono rounded-md transition-all duration-200 ${
                  isActive
                    ? 'text-[#00F0FF] bg-[#00F0FF]/10 border border-[#00F0FF]/30 shadow-[0_0_10px_rgba(0,240,255,0.15)]'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <span className="text-slate-500 mr-1">{String(idx + 1).padStart(2, '0')}</span>
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA Button (Desktop) */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="/resume.pdf"
            download="resume.pdf"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono font-medium rounded-lg bg-[#0E1626] border border-[#00F0FF]/40 text-[#00F0FF] hover:bg-[#00F0FF] hover:text-[#070A10] hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#00F0FF]"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>RESUME</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono font-medium rounded-lg bg-gradient-to-r from-[#0A84FF] to-[#00F0FF] text-[#070A10] font-semibold hover:opacity-90 transition-all duration-200 shadow-md shadow-[#00F0FF]/20"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>CONTACT</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden p-2 rounded-lg bg-[#0E1626] border border-slate-700 text-slate-300 hover:text-white hover:border-[#00F0FF] transition-all focus:outline-none focus:ring-2 focus:ring-[#00F0FF]"
          aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
        >
          {mobileMenuOpen ? <X className="w-5 h-5 text-[#00F0FF]" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#070A10]/95 backdrop-blur-xl border-b border-slate-800 px-4 pt-3 pb-6 shadow-2xl">
          <div className="grid grid-cols-2 gap-2 mb-4">
            {navItems.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 rounded-lg bg-[#0D1424] border border-slate-800 text-xs font-mono text-slate-200 hover:text-[#00F0FF] hover:border-[#00F0FF]/40 transition-colors"
              >
                <span className="text-[#00F0FF] font-semibold">{String(idx + 1).padStart(2, '0')}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
          <div className="flex flex-col sm:hidden gap-2 pt-2 border-t border-slate-800">
            <a
              href="/resume.pdf"
              download="resume.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-mono rounded-lg bg-[#0E1626] border border-[#00F0FF]/40 text-[#00F0FF]"
            >
              <FileText className="w-4 h-4" /> Download Resume
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-mono rounded-lg bg-gradient-to-r from-[#0A84FF] to-[#00F0FF] text-[#070A10] font-bold"
            >
              <Terminal className="w-4 h-4" /> Contact Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
