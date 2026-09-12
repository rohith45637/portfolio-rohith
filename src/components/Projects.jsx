import React, { useState } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projects } from '../data/projects';
import Modal from './Modal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  // Divide into featured (1st), medium (next 2), and standard
  const featuredProject = projects.find(p => p.featured) || projects[0];
  const otherProjects = projects.filter(p => p.id !== featuredProject?.id);
  const mediumProjects = otherProjects.slice(0, 2);
  const gridProjects = otherProjects.slice(2);

  return (
    <section id="projects" className="py-24 md:py-32 border-t border-white/[0.08] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-14">
          <div className="text-xs font-mono text-[#A1A1AA] tracking-widest uppercase mb-2">
            02 / SELECTED PROJECTS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F5F5F5] tracking-tight">
            Engineered systems &amp; defensive tooling.
          </h2>
          <p className="mt-3 text-base text-[#A1A1AA] max-w-2xl">
            Real-world threat detection pipelines, network reconnaissance scanners, and security automation software.
          </p>
        </div>

        {/* 1. Featured Project (Almost Full Width) */}
        {featuredProject && (
          <div className="mb-12 surface-card overflow-hidden group text-left">
            {/* Large Preview Image */}
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden bg-[#0A0A0B] border-b border-white/[0.08]">
              <img
                src={featuredProject.image}
                alt={featuredProject.title}
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                onError={(e) => {
                  e.target.src = '/images/projects/soc-siem.svg';
                }}
              />
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold tracking-wider uppercase bg-[#111113]/90 text-white border border-white/[0.12] backdrop-blur-md">
                  FEATURED PROJECT
                </span>
                {featuredProject.live && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold text-[#32D583] bg-[#111113]/90 border border-[#32D583]/30 backdrop-blur-md">
                    <span className="w-2 h-2 rounded-full bg-[#32D583]" />
                    LIVE
                  </span>
                )}
              </div>
            </div>

            {/* Featured Project Body */}
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] tracking-tight group-hover:text-[#4F7CFF] transition-colors">
                    {featuredProject.title}
                  </h3>
                  <p className="mt-2 text-base text-[#A1A1AA] max-w-3xl leading-relaxed">
                    {featuredProject.description}
                  </p>
                </div>
              </div>

              {/* Tags & Action Links */}
              <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {featuredProject.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md text-xs font-mono text-[#A1A1AA] bg-[#17171A] border border-white/[0.06]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  {featuredProject.live && (
                    <a
                      href={featuredProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#4F7CFF] hover:text-white transition-colors group/link"
                    >
                      <span>VIEW PROJECT</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
                    </a>
                  )}

                  {featuredProject.github && (
                    <a
                      href={featuredProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#A1A1AA] hover:text-white transition-colors group/link"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>GITHUB</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </a>
                  )}

                  <button
                    onClick={() => setSelectedProject(featuredProject)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>CASE STUDY</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. Two Medium Projects Side-by-Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 text-left">
          {mediumProjects.map((project) => (
            <div
              key={project.id}
              className="surface-card flex flex-col justify-between overflow-hidden group"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0A0B] border-b border-white/[0.08]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = '/images/projects/network-scanner.svg';
                  }}
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider bg-[#111113]/90 text-[#A1A1AA] border border-white/[0.08] backdrop-blur-md">
                    {project.date}
                  </span>
                  {project.live && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold text-[#32D583] bg-[#111113]/90 border border-[#32D583]/30 backdrop-blur-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#32D583]" />
                      LIVE
                    </span>
                  )}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-[#F5F5F5] group-hover:text-[#4F7CFF] transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#A1A1AA] line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.08] space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[11px] font-mono text-[#A1A1AA] bg-[#17171A] border border-white/[0.06]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-4">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono font-medium text-[#4F7CFF] hover:underline"
                        >
                          <span>LIVE</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono font-medium text-[#A1A1AA] hover:text-white"
                        >
                          <GithubIcon className="w-3 h-3" />
                          <span>CODE</span>
                        </a>
                      )}
                    </div>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-mono text-[#A1A1AA] hover:text-white cursor-pointer"
                    >
                      DETAILS →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 3. Remaining Projects in Clean Grid */}
        {gridProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {gridProjects.map((project) => (
              <div
                key={project.id}
                className="surface-card p-6 flex flex-col justify-between space-y-4 group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#71717A] mb-2">
                    <span>{project.date}</span>
                    {project.live && (
                      <span className="text-[#32D583] font-semibold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#32D583]" /> LIVE
                      </span>
                    )}
                  </div>
                  <h4 className="text-lg font-bold text-[#F5F5F5] group-hover:text-[#4F7CFF] transition-colors">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-xs text-[#A1A1AA] leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 3).map((tech, idx) => (
                      <span key={idx} className="px-1.5 py-0.5 rounded text-[10px] font-mono text-[#A1A1AA] bg-[#17171A]">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-[#4F7CFF] hover:underline"
                    >
                      OPEN ↗
                    </a>
                  ) : (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-[#A1A1AA] hover:text-white"
                    >
                      GITHUB ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <Modal
          isOpen={Boolean(selectedProject)}
          onClose={() => setSelectedProject(null)}
          title={`CASE STUDY // ${selectedProject.title}`}
        >
          <div className="space-y-5 text-sm text-[#A1A1AA]">
            <div className="rounded-xl overflow-hidden border border-white/[0.08]">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-56 object-cover"
              />
            </div>
            
            <p className="text-base text-[#F5F5F5] leading-relaxed">
              {selectedProject.description}
            </p>

            <div className="p-4 rounded-xl bg-[#17171A] border border-white/[0.06] space-y-1">
              <div className="text-xs font-mono text-white/50 uppercase tracking-wider">
                PROBLEM STATEMENT
              </div>
              <p className="text-xs text-[#F5F5F5] leading-relaxed">
                {selectedProject.problemStatement}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#17171A] border border-white/[0.06] space-y-1">
              <div className="text-xs font-mono text-white/50 uppercase tracking-wider">
                ARCHITECTED SOLUTION
              </div>
              <p className="text-xs text-[#F5F5F5] leading-relaxed">
                {selectedProject.solution}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#17171A] border border-white/[0.06] space-y-1">
              <div className="text-xs font-mono text-white/50 uppercase tracking-wider">
                CYBERSECURITY RELEVANCE &amp; VALUE
              </div>
              <p className="text-xs text-[#F5F5F5] leading-relaxed">
                {selectedProject.cybersecurityRelevance}
              </p>
            </div>

            <div className="pt-2 flex items-center gap-3">
              {selectedProject.live && (
                <a
                  href={selectedProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-[#4F7CFF] text-white font-mono text-xs font-medium flex items-center gap-2 hover:bg-[#3D68EC] transition"
                >
                  <span>Open Live Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              {selectedProject.github && (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white/[0.06] text-white font-mono text-xs font-medium flex items-center gap-2 hover:bg-white/[0.12] transition"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub Repo</span>
                </a>
              )}
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
