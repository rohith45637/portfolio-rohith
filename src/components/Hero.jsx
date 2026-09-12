import React from 'react';
import { 
  ShieldCheck, 
  Terminal, 
  ArrowDown, 
  FileText, 
  FolderGit2, 
  Cpu, 
  Activity, 
  Lock, 
  CheckCircle2, 
  Send 
} from 'lucide-react';
import { profile } from '../data/profile';

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden cyber-grid">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-[#0A84FF]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-[#00F0FF]/8 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[250px] bg-[#8B5CF6]/8 rounded-full blur-[110px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Technical Identity & Call to Action (7 cols) */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Operational HUD Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0E172A]/80 border border-[#10B981]/40 backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.15)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]"></span>
              </span>
              <span className="text-xs font-mono font-medium tracking-wide text-slate-200">
                {profile.systemStatus.statusText}
              </span>
              <span className="hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-[#10B981]/15 text-[#34D399] font-bold">
                {profile.systemStatus.uptime}
              </span>
            </div>

            {/* Main Name & Title */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-[#00F0FF] uppercase tracking-widest">
                <Terminal className="w-3.5 h-3.5" />
                <span>Identity Verification // Security Clearance</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#0A84FF] to-[#A78BFA]">{profile.name}</span>
              </h1>
              
              <p className="text-xl sm:text-2xl font-semibold text-slate-200 font-mono flex items-center gap-2">
                <span className="text-[#00F0FF]">&gt;</span> {profile.headline}
              </p>
              
              <p className="text-sm font-mono text-slate-400">
                {profile.subheadline}
              </p>
            </div>

            {/* Cybersecurity Focused Narrative Intro */}
            <p className="text-base text-slate-300 max-w-2xl leading-relaxed border-l-2 border-[#0A84FF]/40 pl-4 bg-slate-900/30 py-1 rounded-r">
              {profile.heroDescription}
            </p>

            {/* Quick Telemetry Indicators */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
              <div className="p-2.5 rounded-lg bg-[#0D1424]/80 border border-slate-800 flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#00F0FF] shrink-0" />
                <div className="text-left">
                  <div className="text-[10px] font-mono text-slate-400">DEFENSIVE POSTURE</div>
                  <div className="text-xs font-mono text-white font-semibold">SOC &amp; Blue Team</div>
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-[#0D1424]/80 border border-slate-800 flex items-center gap-2.5">
                <Activity className="w-4 h-4 text-[#10B981] shrink-0" />
                <div className="text-left">
                  <div className="text-[10px] font-mono text-slate-400">DETECTION RADAR</div>
                  <div className="text-xs font-mono text-white font-semibold">SIEM &amp; PCAP Triage</div>
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-[#0D1424]/80 border border-slate-800 col-span-2 sm:col-span-1 flex items-center gap-2.5">
                <Lock className="w-4 h-4 text-[#8B5CF6] shrink-0" />
                <div className="text-left">
                  <div className="text-[10px] font-mono text-slate-400">SYSTEM ARCHITECTURE</div>
                  <div className="text-xs font-mono text-white font-semibold">Linux &amp; Python</div>
                </div>
              </div>
            </div>

            {/* Strong Call-to-Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={profile.ctas.primary.href}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-[#00F0FF] to-[#0A84FF] text-[#070A10] font-bold text-sm font-mono shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_25px_rgba(0,240,255,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <FolderGit2 className="w-4 h-4" />
                <span>{profile.ctas.primary.label}</span>
              </a>

              <a
                href={profile.ctas.secondary.href}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0E1626] border border-[#00F0FF]/40 text-[#00F0FF] font-medium text-sm font-mono hover:bg-[#00F0FF]/10 hover:border-[#00F0FF] hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Terminal className="w-4 h-4" />
                <span>{profile.ctas.secondary.label}</span>
              </a>

              <a
                href={profile.ctas.resume.href}
                download="resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-slate-900/80 border border-slate-700 text-slate-200 font-medium text-sm font-mono hover:text-white hover:border-slate-500 transition-all"
              >
                <FileText className="w-4 h-4 text-emerald-400" />
                <span>{profile.ctas.resume.label}</span>
              </a>

              <a
                href={profile.ctas.contact.href}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-slate-900/80 border border-slate-700 text-slate-300 font-medium text-sm font-mono hover:text-white hover:border-slate-500 transition-all"
              >
                <Send className="w-4 h-4 text-[#8B5CF6]" />
                <span>{profile.ctas.contact.label}</span>
              </a>
            </div>

          </div>

          {/* Right Column: Security Profile Visual Frame & Telemetry (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-sm">
              
              {/* Outer Decorative Cyber Glow & Frame */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-[#00F0FF] via-[#0A84FF] to-[#8B5CF6] rounded-2xl blur-lg opacity-40 animate-pulse-slow"></div>
              
              <div className="relative rounded-2xl bg-[#0D1424] border border-[#00F0FF]/30 p-4 shadow-2xl backdrop-blur-xl">
                
                {/* Frame Header Bar */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 tracking-wider">
                    SEC_AGENT_ID // AUTH: OK
                  </span>
                </div>

                {/* Profile Image Area */}
                <div className="relative overflow-hidden rounded-xl bg-[#070A10] border border-slate-800 group">
                  <img
                    src={profile.avatar}
                    alt={`${profile.name} - Cybersecurity Specialist`}
                    className="w-full h-80 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = '/images/profile/placeholder-avatar.svg';
                    }}
                  />
                  
                  {/* Subtle Scanline Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00F0FF]/5 to-transparent pointer-events-none opacity-60"></div>

                  {/* Corner Target Reticles */}
                  <span className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#00F0FF]"></span>
                  <span className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#00F0FF]"></span>
                  <span className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#00F0FF]"></span>
                  <span className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#00F0FF]"></span>

                  {/* Security Verification Tag */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-1.5 rounded-lg bg-[#070A10]/90 border border-emerald-500/40 backdrop-blur-md">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-[11px] font-mono font-semibold text-emerald-300">
                        CREDENTIALS VERIFIED
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">
                      SYS_SEC_V3
                    </span>
                  </div>
                </div>

                {/* Quick Profile Summary Footer */}
                <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>ROLE: DEFENSIVE_SPECIALIST</span>
                  <span className="text-[#00F0FF]">ACTIVE</span>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Scroll Down Indicator */}
        <div className="mt-14 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to About Me"
            className="flex flex-col items-center gap-2 text-slate-500 hover:text-[#00F0FF] transition-colors group"
          >
            <span className="text-[11px] font-mono tracking-widest uppercase">DISCOVER DOSSIER</span>
            <ArrowDown className="w-4 h-4 animate-bounce text-[#00F0FF]" />
          </a>
        </div>

      </div>
    </section>
  );
}
