import React from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  ArrowUpRight,
  Code2,
  FolderOpen
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectsData } from '../data/portfolio';

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#070709]/40 border-b border-slate-900">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/40 border border-blue-500/20 text-blue-400 text-xs font-mono font-medium mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
            Projects
          </h2>
          <p className="text-slate-405 text-xs sm:text-sm mt-2 max-w-xl">
            « Turning concepts into practical solutions. »
          </p>
          <div className="w-12 h-1 bg-blue-600 mt-4 rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <article
              key={project.id}
              className="glass-panel glass-panel-hover rounded-2xl overflow-hidden border border-slate-850 flex flex-col group transition-all duration-300 bg-[#090b11]"
            >
              {/* Image Preview Container */}
              <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090b11] via-transparent to-transparent opacity-95" />
                
                {/* Status Badge */}
                <span className="absolute top-3.5 left-3.5 px-2.5 py-0.5 rounded-md bg-slate-900/90 backdrop-blur-md border border-slate-800 text-[10px] font-mono text-blue-400 font-semibold uppercase tracking-wider">
                  {project.status}
                </span>
              </div>

              {/* Faint Divider line representing card layout */}
              <div className="h-[1px] w-full bg-slate-800/60" />

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="text-base sm:text-lg font-bold font-heading text-white group-hover:text-blue-500 transition-colors flex items-center gap-2">
                    <FolderOpen className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>{project.title}</span>
                  </h3>

                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed min-h-[60px]">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-5 pb-4 border-b border-slate-850/60">
                    {project.tech.map((techItem) => (
                      <span
                        key={techItem}
                        className="px-2 py-0.5 rounded-md bg-[#0e1324] border border-slate-850 text-[10px] font-mono font-medium text-slate-350"
                      >
                        {techItem}
                      </span>
                    ))}
                  </div>

                  {/* Card Action Buttons */}
                  <div className="flex items-center gap-3">
                    {/* GitHub Repo */}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all duration-200"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>

                    {/* Live Demo (if available) */}
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-all duration-200"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-500 bg-slate-900/40 border border-slate-900/60 cursor-not-allowed select-none">
                        <span>Demo (N/A)</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
