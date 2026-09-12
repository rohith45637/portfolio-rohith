import React, { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  FileText, 
  ShieldCheck, 
  AlertTriangle, 
  Lightbulb, 
  Info, 
  Sparkles 
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { projects } from '../data/projects';
import Modal from './Modal';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = filter === 'All'
    ? projects
    : filter === 'Featured'
      ? projects.filter(p => p.featured)
      : projects.filter(p => p.technologies.some(t => t.toLowerCase() === filter.toLowerCase()));

  return (
    <section id="projects" className="py-24 relative border-t border-slate-800/80 bg-[#070A10]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 text-left">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0A84FF]/10 border border-[#0A84FF]/20 text-[#38BDF8] text-xs font-mono font-medium mb-3">
              <span>02</span>
              <span>//</span>
              <span>PRODUCTION &amp; SECURITY TOOLING</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              My Real-Time Projects
            </h2>
            <p className="mt-2 text-base text-slate-400 max-w-2xl">
              Practical security engineering tools, automation pipelines, and defensive architectures built for real-world threat mitigation.
            </p>
          </div>

          {/* Quick Filter Buttons */}
          <div className="flex items-center gap-2 mt-6 md:mt-0 overflow-x-auto pb-2 md:pb-0">
            {['All', 'Featured', 'Python', 'Docker'].map((tag) => (
              <button
                key={tag}
                onClick={() => setFilter(tag)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  filter === tag
                    ? 'bg-[#00F0FF] text-[#070A10] font-bold shadow-[0_0_12px_rgba(0,240,255,0.3)]'
                    : 'bg-[#0D1424] text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="cyber-card flex flex-col justify-between overflow-hidden group text-left"
            >
              {/* Card Image Area with Status Overlay */}
              <div className="relative h-52 overflow-hidden bg-slate-950 border-b border-slate-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = '/images/projects/soc-siem.svg';
                  }}
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1424] via-transparent to-transparent opacity-80" />

                {/* Top Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-[#070A10]/80 border border-slate-700 text-slate-300 backdrop-blur-md">
                    {project.date} // {project.status}
                  </span>
                  {project.featured && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold bg-[#00F0FF]/15 border border-[#00F0FF]/40 text-[#00F0FF] backdrop-blur-md">
                      <Sparkles className="w-3 h-3" /> FEATURED
                    </span>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#00F0FF] transition-colors leading-snug">
                    {project.title}
                  </h3>
                  
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Problem & Solution Mini Snippet */}
                  <div className="mt-4 p-3 rounded-lg bg-slate-900/60 border border-slate-800/80 space-y-2 text-xs">
                    <div className="text-slate-300 flex items-start gap-1.5">
                      <span className="text-amber-400 font-bold font-mono">PROBLEM:</span>
                      <span className="line-clamp-2">{project.problemStatement}</span>
                    </div>
                    <div className="text-slate-300 flex items-start gap-1.5">
                      <span className="text-emerald-400 font-bold font-mono">SOLUTION:</span>
                      <span className="line-clamp-2">{project.solution}</span>
                    </div>
                  </div>

                  {/* Cybersecurity Relevance Box */}
                  <div className="mt-3 flex items-start gap-2 text-xs text-slate-400 bg-[#0A111F] p-2.5 rounded-md border border-[#0A84FF]/20">
                    <ShieldCheck className="w-4 h-4 text-[#0A84FF] shrink-0 mt-0.5" />
                    <span><strong className="text-slate-200">Relevance:</strong> {project.cybersecurityRelevance}</span>
                  </div>
                </div>

                {/* Tech Tags & Action Buttons Footer */}
                <div className="pt-4 border-t border-slate-800 space-y-4">
                  {/* Technology Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800/60 text-slate-300 border border-slate-700/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {/* Live Demo Link */}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-gradient-to-r from-[#00F0FF] to-[#0A84FF] text-[#070A10] hover:opacity-90 transition-all shadow-[0_0_10px_rgba(0,240,255,0.2)]"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>LIVE DEMO</span>
                      </a>
                    )}

                    {/* GitHub Link */}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-[#0E1626] border border-slate-700 text-slate-200 hover:text-white hover:border-[#00F0FF] transition-all"
                      >
                        <GithubIcon className="w-3.5 h-3.5 text-slate-400" />
                        <span>GITHUB</span>
                      </a>
                    )}

                    {/* Documentation Link */}
                    {project.documentation && (
                      <a
                        href={project.documentation}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-[#0E1626] border border-slate-700 text-slate-300 hover:text-[#00F0FF] transition-all"
                      >
                        <FileText className="w-3.5 h-3.5 text-emerald-400" />
                        <span>DOCS</span>
                      </a>
                    )}

                    {/* Deep Dive Modal Trigger */}
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="ml-auto inline-flex items-center gap-1 text-xs font-mono text-[#00F0FF] hover:underline cursor-pointer"
                    >
                      <Info className="w-3.5 h-3.5" />
                      <span>Deep Dive</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Project Deep Dive Modal */}
      {selectedProject && (
        <Modal
          isOpen={Boolean(selectedProject)}
          onClose={() => setSelectedProject(null)}
          title={`PROJECT DEEP DIVE: ${selectedProject.title}`}
        >
          <div className="space-y-4 text-sm text-slate-300">
            <div>
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-48 object-cover rounded-lg border border-slate-700"
              />
            </div>
            
            <p className="leading-relaxed">
              {selectedProject.description}
            </p>

            <div className="p-3.5 rounded-lg bg-[#070A10] border border-amber-500/30">
              <h4 className="font-mono text-xs text-amber-400 font-bold mb-1 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" /> PROBLEM STATEMENT
              </h4>
              <p className="text-xs text-slate-300">{selectedProject.problemStatement}</p>
            </div>

            <div className="p-3.5 rounded-lg bg-[#070A10] border border-emerald-500/30">
              <h4 className="font-mono text-xs text-emerald-400 font-bold mb-1 flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5" /> IMPLEMENTED SOLUTION &amp; ARCHITECTURE
              </h4>
              <p className="text-xs text-slate-300">{selectedProject.solution}</p>
            </div>

            <div className="p-3.5 rounded-lg bg-[#070A10] border border-[#00F0FF]/30">
              <h4 className="font-mono text-xs text-[#00F0FF] font-bold mb-1 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" /> CYBERSECURITY IMPACT &amp; DEFENSIVE VALUE
              </h4>
              <p className="text-xs text-slate-300">{selectedProject.cybersecurityRelevance}</p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              {selectedProject.live && (
                <a
                  href={selectedProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-[#00F0FF] text-[#070A10] font-bold font-mono text-xs flex items-center gap-1.5"
                >
                  <ExternalLink className="w-4 h-4" /> Open Live Application
                </a>
              )}
              {selectedProject.github && (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-[#0E1626] border border-slate-700 text-white font-mono text-xs flex items-center gap-1.5 hover:border-[#00F0FF]"
                >
                  <GithubIcon className="w-4 h-4" /> View GitHub Repository
                </a>
              )}
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
