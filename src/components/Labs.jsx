import React, { useState, useMemo } from 'react';
import { 
  Terminal, 
  Search, 
  Filter, 
  ExternalLink, 
  FileText, 
  CheckCircle2, 
  Wrench, 
  Zap 
} from 'lucide-react';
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
        lab.skills.some(s => s.toLowerCase().includes(query)) ||
        lab.result.toLowerCase().includes(query)
      );

      return categoryMatch && difficultyMatch && textMatch;
    });
  }, [searchQuery, selectedCategory, selectedDifficulty]);

  const getDifficultyBadge = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner':
        return 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400';
      case 'intermediate':
        return 'bg-amber-500/15 border-amber-500/40 text-amber-400';
      case 'advanced':
        return 'bg-purple-500/15 border-purple-500/40 text-purple-300';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <section id="labs" className="py-24 relative border-t border-slate-800/80 bg-[#070A10]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 text-[#A78BFA] text-xs font-mono font-medium mb-3">
            <span>03</span>
            <span>//</span>
            <span>PRACTICAL WAR ROOM &amp; INVESTIGATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Cybersecurity Labs
          </h2>
          <p className="mt-2 text-base text-slate-400 max-w-2xl">
            Documented telemetry investigations, packet captures, penetration tests, and defensive triage workflows from TryHackMe, HackTheBox, and custom virtual SOC environments.
          </p>
        </div>

        {/* Filter & Search HUD Bar */}
        <div className="p-4 sm:p-5 rounded-xl bg-[#0D1424] border border-slate-800 shadow-xl mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            
            {/* Search Input */}
            <div className="md:col-span-6 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search labs by tool (Wireshark, Splunk), skill, keyword..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#070A10] border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF] font-mono transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Difficulty Dropdown / Selector */}
            <div className="md:col-span-6 flex items-center justify-start md:justify-end gap-2 overflow-x-auto">
              <span className="text-xs font-mono text-slate-400 shrink-0 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> Difficulty:
              </span>
              {labDifficulties.map((diff) => (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition ${
                    selectedDifficulty === diff
                      ? 'bg-[#00F0FF] text-[#070A10] font-bold shadow-[0_0_10px_rgba(0,240,255,0.3)]'
                      : 'bg-[#070A10] text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>

          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pt-1 pb-1">
            {labCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-md text-xs font-mono shrink-0 transition ${
                  selectedCategory === cat
                    ? 'bg-[#8B5CF6] text-white font-semibold shadow-[0_0_10px_rgba(139,92,246,0.3)]'
                    : 'bg-[#070A10]/60 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Result Count Indicator */}
          <div className="text-left text-xs font-mono text-slate-500">
            SHOWING <span className="text-[#00F0FF] font-bold">{filteredLabs.length}</span> LABS MATCHING TELEMETRY QUERY
          </div>
        </div>

        {/* Labs Grid */}
        {filteredLabs.length === 0 ? (
          <div className="p-12 text-center cyber-card">
            <Terminal className="w-10 h-10 text-slate-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white font-mono">No Labs Match Your Search Filter</h3>
            <p className="text-sm text-slate-400 mt-1">Try resetting the difficulty or clearing the search text query.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedDifficulty('All');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-[#0E1626] border border-[#00F0FF]/40 text-[#00F0FF] text-xs font-mono"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {filteredLabs.map((lab) => (
              <div
                key={lab.id}
                className="cyber-card flex flex-col justify-between overflow-hidden group hover:border-[#00F0FF]/50 transition-all"
              >
                {/* Lab Screenshot Header */}
                <div className="relative h-44 overflow-hidden bg-slate-950 border-b border-slate-800">
                  <img
                    src={lab.screenshot}
                    alt={lab.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = '/images/labs/incident-response.svg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1424] via-transparent to-transparent opacity-85" />
                  
                  {/* Category & Difficulty Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#070A10]/90 border border-slate-700 text-slate-300 backdrop-blur-md">
                      {lab.platform}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border backdrop-blur-md ${getDifficultyBadge(lab.difficulty)}`}>
                      {lab.difficulty}
                    </span>
                  </div>

                  <div className="absolute bottom-2 left-3">
                    <span className="text-[11px] font-mono text-[#00F0FF] font-medium bg-[#070A10]/80 px-2 py-0.5 rounded">
                      {lab.category}
                    </span>
                  </div>
                </div>

                {/* Lab Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-[#00F0FF] transition-colors leading-snug">
                      {lab.title}
                    </h3>

                    {/* Result Callout */}
                    <div className="mt-3 p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-500/30 text-xs text-emerald-300">
                      <div className="font-mono font-bold text-[10px] uppercase text-emerald-400 flex items-center gap-1 mb-1">
                        <CheckCircle2 className="w-3 h-3" /> OUTCOME / EVIDENCE
                      </div>
                      <p className="line-clamp-2">{lab.result}</p>
                    </div>

                    {/* Tools Used */}
                    <div className="mt-3">
                      <div className="text-[10px] font-mono text-slate-400 mb-1.5 flex items-center gap-1">
                        <Wrench className="w-3 h-3 text-[#38BDF8]" /> TOOLS DEPLOYED
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {lab.tools.map((tool, idx) => (
                          <span
                            key={idx}
                            className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#070A10] text-slate-300 border border-slate-800"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Skills Learned */}
                    <div className="mt-2.5">
                      <div className="text-[10px] font-mono text-slate-400 mb-1.5 flex items-center gap-1">
                        <Zap className="w-3 h-3 text-amber-400" /> COMPETENCIES
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {lab.skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-purple-950/20 text-purple-300 border border-purple-800/40"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Lab Action Links */}
                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
                    {lab.writeup && (
                      <a
                        href={lab.writeup}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#00F0FF] hover:underline"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Write-up</span>
                      </a>
                    )}

                    {lab.github && (
                      <a
                        href={lab.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-400 hover:text-white"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                    )}

                    {lab.external && (
                      <a
                        href={lab.external}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-400 hover:text-white"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Platform</span>
                      </a>
                    )}
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
