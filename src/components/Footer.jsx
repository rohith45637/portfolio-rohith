import React from 'react';
import { Shield, Mail, FileText, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { profile } from '../data/profile';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-800 bg-[#05080F] text-slate-400 py-12 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800/80">
          
          {/* Col 1: Identity & Mission (5 cols) */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-[#0E1626] border border-[#00F0FF]/30 text-[#00F0FF]">
                <Shield className="w-4 h-4" />
              </div>
              <span className="text-white font-mono font-bold tracking-wider text-sm">
                {profile.name}
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono leading-relaxed max-w-sm">
              {profile.headline} — Dedicated to threat detection, resilient systems, and active security defense.
            </p>
            <div className="inline-flex items-center gap-2 text-[11px] font-mono text-emerald-400 bg-emerald-950/20 px-2.5 py-1 rounded border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>DEPLOYMENT: RENDER_COMPLIANT_VITE_BUILD</span>
            </div>
          </div>

          {/* Col 2: Navigation Links (4 cols) */}
          <div className="md:col-span-4 space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300">
              Direct Telemetry Links
            </h4>
            <div className="grid grid-cols-2 gap-1.5 text-xs font-mono">
              <a href="#about" className="hover:text-[#00F0FF] transition-colors">01 // About</a>
              <a href="#projects" className="hover:text-[#00F0FF] transition-colors">02 // Projects</a>
              <a href="#labs" className="hover:text-[#00F0FF] transition-colors">03 // Labs</a>
              <a href="#skills" className="hover:text-[#00F0FF] transition-colors">04 // Skills</a>
              <a href="#certifications" className="hover:text-[#00F0FF] transition-colors">05 // Certs</a>
              <a href="#experience" className="hover:text-[#00F0FF] transition-colors">06 // Experience</a>
              <a href="#education" className="hover:text-[#00F0FF] transition-colors">07 // Education</a>
              <a href="#achievements" className="hover:text-[#00F0FF] transition-colors">08 // Honors</a>
            </div>
          </div>

          {/* Col 3: Social & Resume (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300">
              Connect &amp; Assets
            </h4>
            <div className="flex items-center gap-3">
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2 rounded-lg bg-[#0D1424] border border-slate-800 text-slate-300 hover:text-[#00F0FF] hover:border-[#00F0FF]/40 transition"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 rounded-lg bg-[#0D1424] border border-slate-800 text-slate-300 hover:text-[#0A84FF] hover:border-[#0A84FF]/40 transition"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profile.contact.email}`}
                aria-label="Send Email"
                className="p-2 rounded-lg bg-[#0D1424] border border-slate-800 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="/resume.pdf"
                download="resume.pdf"
                aria-label="Download Resume"
                className="p-2 rounded-lg bg-[#0D1424] border border-slate-800 text-slate-300 hover:text-purple-400 hover:border-purple-500/40 transition"
              >
                <FileText className="w-4 h-4" />
              </a>
            </div>
            <div>
              <button
                onClick={scrollToTop}
                className="text-xs font-mono text-slate-400 hover:text-[#00F0FF] flex items-center gap-1 transition"
              >
                <ArrowUp className="w-3.5 h-3.5" /> Back to Top
              </button>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-500 gap-2">
          <div>
            &copy; {new Date().getFullYear()} {profile.name}. All Rights Reserved.
          </div>
          <div className="flex items-center gap-3">
            <span>Built with React &amp; Tailwind</span>
            <span>•</span>
            <span>Zero Tracking</span>
            <span>•</span>
            <span>Static Deployment Ready</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
