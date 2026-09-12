import React, { useState, useMemo } from 'react';
import { Search, ArrowUpRight, FileText } from 'lucide-react';
import { GithubIcon } from './Icons';
import { labs, labCategories, labDifficulties } from '../data/labs';

export default function Labs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');

  const filteredLabs = useMemo(() => {
    return labs.filter((lab) => {
      const categoryMatch = selectedCategory === 'All' || lab.category.toLowerCase() === selectedCategory.toLowerCase();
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
    <section id="labs" className="py-24 md:py-32 border-t border-white/[0.08] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-12">
          <div className="text-xs font-mono text-[#A1A1AA] tracking-widest uppercase mb-2">
            03 / SECURITY LABS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F5F5F5] tracking-tight">
            Documented telemetry &amp; simulations.
          </h2>
          <p className="mt-3 text-base text-[#A1A1AA] max-w-2xl">
            Hands-on packet captures, memory dump dissections, and incident response scenarios on TryHackMe, PortSwigger, and virtual testbeds.
          </p>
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
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#111113] border border-white/[0.08] text-xs font-mono text-[#F5F5F5] placeholder-[#71717A] focus:outline-none focus:border-white/[0.2] transition"
            />
          </div>

          {/* Category & Difficulty Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            {['All', 'SOC Labs', 'Network Security', 'Web Security', 'Digital Forensics'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-white text-[#0A0A0B] font-semibold'
                    : 'bg-[#111113] text-[#A1A1AA] hover:text-white border border-white/[0.06]'
                }`}
              >
                {cat}
              </button>
            ))}

            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#111113] text-[#A1A1AA] border border-white/[0.08] focus:outline-none"
            >
              {labDifficulties.map((diff) => (
                <option key={diff} value={diff}>
                  Difficulty: {diff}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block surface-card overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] text-[11px] font-mono text-[#71717A] uppercase tracking-wider bg-[#17171A]">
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
                        ? 'text-[#32D583]'
                        : lab.difficulty.toLowerCase() === 'intermediate'
                          ? 'text-[#F59E0B]'
                          : 'text-[#7C5CFF]'
                    }`}>
                      {lab.difficulty}
                    </span>
                  </td>

                  <td className="py-4 px-4">
                    <div className="flex flex-wrap gap-1 max-w-[200px]">
                      {lab.tools.slice(0, 3).map((tool, idx) => (
                        <span key={idx} className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#17171A] text-[#A1A1AA]">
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

        {/* Mobile Cards View */}
        <div className="md:hidden space-y-4 text-left">
          {filteredLabs.map((lab) => (
            <div key={lab.id} className="surface-card p-5 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-[#71717A]">
                <span>{lab.platform}</span>
                <span className={
                  lab.difficulty.toLowerCase() === 'beginner'
                    ? 'text-[#32D583]'
                    : lab.difficulty.toLowerCase() === 'intermediate'
                      ? 'text-[#F59E0B]'
                      : 'text-[#7C5CFF]'
                }>
                  {lab.difficulty}
                </span>
              </div>

              <h4 className="text-base font-bold text-[#F5F5F5] leading-snug">
                {lab.title}
              </h4>

              <p className="text-xs text-[#A1A1AA] leading-relaxed">
                {lab.result}
              </p>

              <div className="flex flex-wrap gap-1 pt-1">
                {lab.tools.map((t, idx) => (
                  <span key={idx} className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#17171A] text-[#A1A1AA]">
                    {t}
                  </span>
                ))}
              </div>

              {lab.writeup && (
                <div className="pt-2 border-t border-white/[0.06] flex justify-end">
                  <a
                    href={lab.writeup}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-[#4F7CFF]"
                  >
                    <span>Read Write-up</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
