import React, { useState, useMemo, useRef } from 'react';
import { Search, ArrowUpRight, LayoutGrid, Table as TableIcon, Activity } from 'lucide-react';
import { labs, labDifficulties } from '../data/labs';
import SectionWatermark from './SectionWatermark';

function TiltLabCard({ lab }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [spotlight, setSpotlight] = useState({ x: -100, y: -100, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Up to 6 degrees of 3D tilt
    const tiltX = -((y - centerY) / centerY) * 6;
    const tiltY = ((x - centerX) / centerX) * 6;

    setTilt({ x: tiltX, y: tiltY });
    setSpotlight({ x, y, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setSpotlight({ x: -100, y: -100, opacity: 0 });
  };

  const difficultyColor = 
    lab.difficulty.toLowerCase() === 'beginner'
      ? 'text-[#2DD4A8] bg-[#2DD4A8]/10 border-[#2DD4A8]/20'
      : lab.difficulty.toLowerCase() === 'intermediate'
        ? 'text-[#F59E0B] bg-[#F59E0B]/10 border-[#F59E0B]/20'
        : 'text-[#8B5CF6] bg-[#8B5CF6]/10 border-[#8B5CF6]/20';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: tilt.x === 0 && tilt.y === 0 ? 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
      }}
      className="relative rounded-2xl bg-[#0E1017]/90 border border-white/[0.08] hover:border-[#4F7CFF]/50 p-6 flex flex-col justify-between group shadow-xl transition-colors duration-300 text-left overflow-hidden will-change-transform"
    >
      {/* Localized Cursor Border Spotlight */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(350px circle at ${spotlight.x}px ${spotlight.y}px, rgba(79, 124, 255, 0.15), transparent 75%)`,
        }}
      />

      {/* Card Header: Platform & Difficulty */}
      <div>
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.06] text-xs font-mono mb-3">
          <span className="text-[#A1A1AA] flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-[#22D3EE]" />
            <span>{lab.platform}</span>
          </span>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border ${difficultyColor}`}>
            {lab.difficulty}
          </span>
        </div>

        {/* Screenshot Preview if available */}
        {lab.screenshot && (
          <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#07070A] border border-white/[0.06] mb-3 group/img">
            <img
              src={lab.screenshot}
              alt={lab.title}
              className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
              onError={(e) => {
                e.target.src = '/images/labs/incident-response.svg';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E1017]/80 via-transparent to-transparent pointer-events-none" />
          </div>
        )}

        {/* Title & Category */}
        <div className="pt-1">
          <div className="text-[10px] font-mono text-[#22D3EE] uppercase tracking-widest mb-1">
            {lab.category}
          </div>
          <h3 className="text-lg font-bold text-[#F5F5F5] group-hover:text-[#4F7CFF] transition-colors leading-snug">
            {lab.title}
          </h3>
          <p className="mt-2 text-xs text-[#A1A1AA] leading-relaxed line-clamp-2">
            {lab.result}
          </p>
        </div>
      </div>

      {/* Card Footer: Tools & Action Link */}
      <div className="pt-4 mt-4 border-t border-white/[0.06] flex flex-col gap-3">
        <div className="flex flex-wrap gap-1">
          {lab.tools.map((t, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.03] text-[#A1A1AA] border border-white/[0.06]"
            >
              {t}
            </span>
          ))}
        </div>

        {lab.writeup && (
          <div className="flex justify-end pt-1">
            <a
              href={lab.writeup}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#4F7CFF] hover:text-white transition-colors group/link"
            >
              <span>INVESTIGATION WRITE-UP</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

const LAB_FILTER_TABS = ['ALL', 'SOC', 'BLUE TEAM', 'WEB', 'NETWORK', 'CTF', 'FORENSICS'];

export default function Labs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'table'

  const filteredLabs = useMemo(() => {
    return labs.filter((lab) => {
      const cat = lab.category.toLowerCase();
      let categoryMatch = false;

      if (selectedCategory === 'ALL') categoryMatch = true;
      else if (selectedCategory === 'SOC' && cat.includes('soc')) categoryMatch = true;
      else if (selectedCategory === 'BLUE TEAM' && cat.includes('blue')) categoryMatch = true;
      else if (selectedCategory === 'WEB' && cat.includes('web')) categoryMatch = true;
      else if (selectedCategory === 'NETWORK' && cat.includes('network')) categoryMatch = true;
      else if (selectedCategory === 'CTF' && cat.includes('ctf')) categoryMatch = true;
      else if (selectedCategory === 'FORENSICS' && cat.includes('forensic')) categoryMatch = true;
      else if (cat === selectedCategory.toLowerCase()) categoryMatch = true;

      const difficultyMatch = selectedDifficulty === 'All' || lab.difficulty.toLowerCase() === selectedDifficulty.toLowerCase();
      const query = searchQuery.toLowerCase().trim();
      const textMatch = !query || (
        lab.title.toLowerCase().includes(query) ||
        lab.platform.toLowerCase().includes(query) ||
        lab.tools.some(t => t.toLowerCase().includes(query)) ||
        lab.skills.some(s => s.toLowerCase().includes(query))
      );

      return categoryMatch && difficultyMatch && textMatch;
    });
  }, [searchQuery, selectedCategory, selectedDifficulty]);

  return (
    <section id="labs" className="py-24 md:py-32 border-t border-white/[0.08] relative bg-gradient-to-b from-transparent via-[#0B0D18]/30 to-transparent overflow-hidden">
      {/* Huge Section Background Title with Clipped Light Sweep */}
      <SectionWatermark text="LABS" theme="cyan-violet" />

      {/* Aurora Ambient Background Light */}
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-[#22D3EE]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 -left-40 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE] tracking-widest uppercase mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-pulse" />
              <span>04 / CYBERSECURITY LABS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F5F5F5] tracking-tight">
              Documented telemetry &amp; simulations.
            </h2>
            <p className="mt-3 text-base text-[#A1A1AA] max-w-2xl">
              Hands-on packet captures, memory dump dissections, and incident response scenarios on TryHackMe, PortSwigger, and isolated sandbox testbeds.
            </p>
          </div>

          {/* View Mode Toggle: Cards vs Table */}
          <div className="inline-flex p-1 rounded-xl bg-[#0E1017] border border-white/[0.08] self-start md:self-end">
            <button
              onClick={() => setViewMode('cards')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                viewMode === 'cards'
                  ? 'bg-white text-[#07070A] font-bold shadow'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>3D CARDS</span>
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-white text-[#07070A] font-bold shadow'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              <TableIcon className="w-3.5 h-3.5" />
              <span>MATRIX TABLE</span>
            </button>
          </div>
        </div>

        {/* Minimal Filters Bar */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#71717A]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by tool, keyword, platform..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#0E1017] border border-white/[0.08] text-xs font-mono text-[#F5F5F5] placeholder-[#71717A] focus:outline-none focus:border-[#4F7CFF] transition"
            />
          </div>

          {/* Category & Difficulty Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            {LAB_FILTER_TABS.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#4F7CFF] text-white font-semibold shadow-md shadow-[#4F7CFF]/20 border border-[#4F7CFF]'
                    : 'bg-[#0E1017] text-[#A1A1AA] hover:text-white border border-white/[0.06]'
                }`}
              >
                {cat}
              </button>
            ))}

            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#0E1017] text-[#A1A1AA] border border-white/[0.08] focus:outline-none cursor-pointer"
            >
              {labDifficulties.map((diff) => (
                <option key={diff} value={diff}>
                  Level: {diff}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 1. Interactive 3D Tilt Cards View (Default) */}
        {viewMode === 'cards' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLabs.map((lab) => (
              <TiltLabCard key={lab.id} lab={lab} />
            ))}
          </div>
        )}

        {/* 2. Structured Matrix Table View */}
        {viewMode === 'table' && (
          <div className="surface-card overflow-hidden text-left">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/[0.08] text-[11px] font-mono text-[#71717A] uppercase tracking-wider bg-[#0E1017]">
                    <th className="py-3.5 px-6 font-medium">LAB &amp; SCENARIO</th>
                    <th className="py-3.5 px-4 font-medium">PLATFORM</th>
                    <th className="py-3.5 px-4 font-medium">CATEGORY</th>
                    <th className="py-3.5 px-4 font-medium">LEVEL</th>
                    <th className="py-3.5 px-4 font-medium">TOOLS</th>
                    <th className="py-3.5 px-6 text-right font-medium">WRITE-UP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {filteredLabs.map((lab) => (
                    <tr
                      key={lab.id}
                      className="hover:bg-white/[0.02] transition-colors group"
                    >
                      <td className="py-4 px-6">
                        <div className="font-semibold text-sm text-[#F5F5F5] group-hover:text-[#4F7CFF] transition-colors">
                          {lab.title}
                        </div>
                        <div className="text-xs text-[#71717A] mt-0.5 line-clamp-1">
                          {lab.result}
                        </div>
                      </td>

                      <td className="py-4 px-4 text-xs font-mono text-[#A1A1AA]">
                        {lab.platform}
                      </td>

                      <td className="py-4 px-4 text-xs font-mono text-[#A1A1AA]">
                        {lab.category}
                      </td>

                      <td className="py-4 px-4">
                        <span className={`text-[11px] font-mono font-medium ${
                          lab.difficulty.toLowerCase() === 'beginner'
                            ? 'text-[#2DD4A8]'
                            : lab.difficulty.toLowerCase() === 'intermediate'
                              ? 'text-[#F59E0B]'
                              : 'text-[#8B5CF6]'
                        }`}>
                          {lab.difficulty}
                        </span>
                      </td>

                      <td className="py-4 px-4">
                        <div className="flex flex-wrap gap-1 max-w-[200px]">
                          {lab.tools.slice(0, 3).map((tool, idx) => (
                            <span key={idx} className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/[0.03] text-[#A1A1AA]">
                              {tool}
                            </span>
                          ))}
                        </div>
                      </td>

                      <td className="py-4 px-6 text-right">
                        {lab.writeup ? (
                          <a
                            href={lab.writeup}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-mono text-[#4F7CFF] hover:underline"
                          >
                            <span>Notes</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <span className="text-xs font-mono text-[#71717A]">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {filteredLabs.length === 0 && (
          <div className="py-16 text-center text-[#71717A] font-mono text-xs">
            NO SIMULATIONS MATCHING SPECIFIED FILTER TELEMETRY
          </div>
        )}

      </div>
    </section>
  );
}
