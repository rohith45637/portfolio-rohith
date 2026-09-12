import React from 'react';
import { 
  FileText, 
  Download, 
  Eye, 
  CheckCircle2, 
  ShieldCheck 
} from 'lucide-react';
import { profile } from '../data/profile';

export default function Resume() {
  return (
    <section id="resume" className="py-24 relative border-t border-slate-800/80 bg-[#070A10]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#10B981]/10 border border-[#10B981]/20 text-[#34D399] text-xs font-mono font-medium mb-3">
            <span>09</span>
            <span>//</span>
            <span>OFFICIAL CURRICULUM VITAE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Curriculum Vitae / Resume
          </h2>
          <p className="mt-2 text-base text-slate-400 max-w-2xl">
            Optimized for technical recruiters and engineering managers. Direct PDF download and live document preview available.
          </p>
        </div>

        {/* Highlight Card */}
        <div className="max-w-4xl mx-auto cyber-card p-8 sm:p-10 text-left border-[#00F0FF]/30">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-xl bg-[#0E1626] border border-[#00F0FF]/40 text-[#00F0FF] shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                <FileText className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">
                  {profile.name} — Resume
                </h3>
                <p className="text-xs sm:text-sm font-mono text-slate-400 mt-1">
                  Format: PDF Document • Last Updated: 2024 • Target: Security Engineering &amp; SOC
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={profile.ctas.resume.href}
                download="resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-[#00F0FF] to-[#0A84FF] text-[#070A10] font-bold font-mono text-xs shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:opacity-95 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD PDF</span>
              </a>

              <a
                href={profile.ctas.resume.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-[#0E1626] border border-slate-700 text-slate-200 font-mono text-xs hover:text-white hover:border-[#00F0FF] transition-all"
              >
                <Eye className="w-4 h-4 text-[#00F0FF]" />
                <span>VIEW IN NEW TAB</span>
              </a>
            </div>
          </div>

          {/* Quick Recruiter Summary Bullet Points */}
          <div className="mt-6 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#00F0FF] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> 30-Second Recruiter Summary:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-300 font-mono">
              <div className="flex items-start gap-2 p-2.5 rounded-lg bg-[#070A10]/60 border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Hands-on experience with Splunk, Wireshark, Elastic Stack &amp; Suricata.</span>
              </div>
              <div className="flex items-start gap-2 p-2.5 rounded-lg bg-[#070A10]/60 border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Proficient in Python automation, socket scripting &amp; Linux administration.</span>
              </div>
              <div className="flex items-start gap-2 p-2.5 rounded-lg bg-[#070A10]/60 border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Demonstrated offensive &amp; defensive problem solving in CTFs &amp; THM labs.</span>
              </div>
              <div className="flex items-start gap-2 p-2.5 rounded-lg bg-[#070A10]/60 border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Clear communicator capable of drafting incident reports &amp; technical docs.</span>
              </div>
            </div>
          </div>

          {/* File location note for easy maintenance */}
          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-500">
            <span>RESUME_SOURCE: /public/resume.pdf</span>
            <span className="text-emerald-400">READY FOR DOWNLOAD</span>
          </div>

        </div>

      </div>
    </section>
  );
}
