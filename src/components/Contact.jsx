import React, { useState } from 'react';
import { 
  Mail, 
  Copy, 
  Check, 
  Send, 
  MapPin, 
  Clock 
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { profile } from '../data/profile';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-24 relative border-t border-slate-800/80 bg-[#070A10]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#00F0FF]/10 border border-[#00F0FF]/20 text-[#00F0FF] text-xs font-mono font-medium mb-3">
            <span>10</span>
            <span>//</span>
            <span>SECURE COMMUNICATION CHANNEL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Contact &amp; Connect
          </h2>
          <p className="mt-2 text-base text-slate-400 max-w-2xl">
            Interested in discussing defensive security roles, incident response, or collaborative projects? Reach out through verified channels.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-left max-w-5xl mx-auto">
          
          {/* Email Hub (6 cols) */}
          <div className="md:col-span-6 cyber-card p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-[#0E1626] border border-[#00F0FF]/40 text-[#00F0FF]">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Direct Email</h3>
                  <p className="text-xs font-mono text-slate-400">Preferred primary communication</p>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#070A10] border border-slate-800 flex items-center justify-between gap-2">
                <span className="font-mono text-xs sm:text-sm text-[#00F0FF] select-all truncate">
                  {profile.contact.email}
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-md bg-[#0E1626] border border-slate-700 text-xs font-mono text-slate-200 hover:text-white hover:border-[#00F0FF] flex items-center gap-1.5 shrink-0 transition"
                  title="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800">
              <a
                href={`mailto:${profile.contact.email}`}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-gradient-to-r from-[#00F0FF] to-[#0A84FF] text-[#070A10] font-bold font-mono text-xs hover:opacity-95 shadow-[0_0_15px_rgba(0,240,255,0.25)] transition"
              >
                <Send className="w-4 h-4" />
                <span>OPEN EMAIL CLIENT (MAILTO)</span>
              </a>
            </div>
          </div>

          {/* Social Profiles & Availability (6 cols) */}
          <div className="md:col-span-6 space-y-4 flex flex-col justify-between">
            
            {/* LinkedIn Card */}
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-card p-5 flex items-center justify-between group hover:border-[#0A84FF] transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-[#0E1626] border border-slate-800 text-[#0A84FF] group-hover:scale-110 transition-transform">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-[#00F0FF] transition-colors">
                    LinkedIn Network
                  </h4>
                  <p className="text-xs text-slate-400 font-mono">Professional timeline &amp; endorsements</p>
                </div>
              </div>
              <span className="text-xs font-mono text-slate-500 group-hover:text-[#00F0FF] transition-colors">&rarr;</span>
            </a>

            {/* GitHub Card */}
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-card p-5 flex items-center justify-between group hover:border-[#8B5CF6] transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-[#0E1626] border border-slate-800 text-[#A78BFA] group-hover:scale-110 transition-transform">
                  <GithubIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-[#A78BFA] transition-colors">
                    GitHub Repositories
                  </h4>
                  <p className="text-xs text-slate-400 font-mono">Open source security tooling &amp; scripts</p>
                </div>
              </div>
              <span className="text-xs font-mono text-slate-500 group-hover:text-[#A78BFA] transition-colors">&rarr;</span>
            </a>

            {/* Availability Status Card */}
            <div className="cyber-card p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                <Clock className="w-4 h-4" />
                <span>AVAILABILITY STATUS</span>
              </div>
              <p className="text-sm text-slate-300">
                Open to Full-Time, Internship, and Consulting opportunities.
              </p>
              <div className="flex items-center gap-2 text-xs font-mono text-slate-500 pt-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{profile.contact.location}</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
