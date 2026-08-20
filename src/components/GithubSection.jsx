import React from 'react';
import { Folder, Star, GitFork, ArrowUpRight, BarChart2 } from 'lucide-react';
import { GithubIcon } from './Icons';
import { personalInfo } from '../data/portfolio';

// Generates an array representing 12 weeks of mock contribution activity
// 0: no commits, 1: low, 2: medium, 3: high commits
const contributionWeeks = [
  [0, 1, 0, 2, 0, 1, 0],
  [1, 0, 3, 0, 1, 2, 0],
  [0, 2, 0, 1, 0, 3, 1],
  [1, 0, 1, 0, 2, 0, 0],
  [2, 3, 1, 0, 1, 0, 2],
  [0, 1, 2, 0, 3, 1, 0],
  [1, 0, 0, 2, 0, 1, 3],
  [0, 2, 1, 0, 1, 0, 0],
  [3, 1, 0, 2, 0, 2, 1],
  [0, 0, 1, 3, 1, 0, 2],
  [1, 2, 0, 1, 0, 3, 0],
  [2, 0, 2, 1, 2, 0, 1]
];

const commitColors = {
  0: "bg-slate-900 border-slate-950",
  1: "bg-blue-900/40 border-blue-900/60",
  2: "bg-blue-600/50 border-blue-500/30",
  3: "bg-blue-500 border-blue-400"
};

const featuredRepos = [
  {
    name: "Portfolio",
    description: "Personal portfolio website built with React and Tailwind CSS showcasing project works, education timeline, and goals.",
    lang: "JavaScript",
    langColor: "bg-yellow-500",
    stars: 1,
    forks: 0
  },
  {
    name: "Digital-Queue-System",
    description: "Digital queue management concept designed to organize waiting users and make queue handling more efficient.",
    lang: "HTML / CSS / JS",
    langColor: "bg-blue-500",
    stars: 0,
    forks: 0
  }
];

export default function GithubSection() {
  return (
    <section id="github" className="py-24 relative overflow-hidden bg-[#070709]/40 border-b border-slate-900">
      {/* Background Subtle Accent */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/40 border border-blue-500/20 text-blue-400 text-xs font-mono font-medium mb-3">
            <GithubIcon className="w-3.5 h-3.5" />
            <span>CODE REPOSITORIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
            GitHub Activity
          </h2>
          <div className="w-12 h-1 bg-blue-600 mt-4 rounded-full" />
        </div>

        {/* Dashboard Wrapper */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Profile Card & Language Stats (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Minimal profile badge */}
            <div className="glass-panel p-6 rounded-2xl border border-slate-850 bg-[#090b11]/70 flex flex-col items-center text-center justify-between flex-1">
              <div className="space-y-4 w-full">
                {/* GitHub Logo Header */}
                <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 mx-auto shadow-inner">
                  <GithubIcon className="w-6 h-6" />
                </div>
                
                <div>
                  <h3 className="text-base font-bold text-white">Vansh-Dhawan1207</h3>
                  <p className="text-xs font-mono text-slate-500 mt-0.5">github.com/Vansh-Dhawan1207</p>
                </div>
              </div>

              <a 
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-6 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-md shadow-blue-500/10 group"
              >
                <span>View Full Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Language stats card */}
            <div className="glass-panel p-6 rounded-2xl border border-slate-850 bg-[#090b11]/70 flex-1">
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                <BarChart2 className="w-3.5 h-3.5 text-blue-500" />
                <span>Most-Used Languages</span>
              </h4>
              
              <div className="space-y-4">
                {/* Language bars */}
                {[
                  { name: "JavaScript", pct: "45%", color: "bg-yellow-500" },
                  { name: "C++", pct: "35%", color: "bg-blue-500" },
                  { name: "HTML / CSS", pct: "20%", color: "bg-orange-500" }
                ].map((lang) => (
                  <div key={lang.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-300">{lang.name}</span>
                      <span className="font-mono text-slate-500">{lang.pct}</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                      <div className={`h-full ${lang.color} rounded-full`} style={{ width: lang.pct }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Activity Grid & Repos (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-6 justify-between">
            
            {/* Simulated Contribution Grid */}
            <div className="glass-panel p-6 rounded-2xl border border-slate-850 bg-[#090b11]/70">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  // Contributions Calendar Placeholder
                </h4>
                <div className="flex items-center gap-1 text-[10px] text-slate-500 font-mono">
                  <span>Less</span>
                  <span className="w-2.5 h-2.5 rounded-sm bg-slate-900 border border-slate-950"></span>
                  <span className="w-2.5 h-2.5 rounded-sm bg-blue-900/40 border-blue-900/60"></span>
                  <span className="w-2.5 h-2.5 rounded-sm bg-blue-600/50 border-blue-500/30"></span>
                  <span className="w-2.5 h-2.5 rounded-sm bg-blue-500 border-blue-400"></span>
                  <span>More</span>
                </div>
              </div>

              {/* Grid Box */}
              <div className="w-full overflow-x-auto pb-2">
                <div className="flex gap-[4px] min-w-[320px]">
                  {contributionWeeks.map((week, weekIdx) => (
                    <div key={weekIdx} className="flex flex-col gap-[4px] flex-1">
                      {week.map((level, dayIdx) => (
                        <div 
                          key={dayIdx} 
                          className={`aspect-square w-full rounded-sm border ${commitColors[level]} transition-colors duration-300 hover:opacity-80`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-[10px] font-mono text-slate-500 mt-4 leading-relaxed">
                * Calendar represents mock development activities. Check the active GitHub profile for real-time contributions.
              </p>
            </div>

            {/* Featured Repos */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono text-slate-450 uppercase tracking-wider px-1">
                Featured Repositories
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {featuredRepos.map((repo) => (
                  <a
                    key={repo.name}
                    href={`${personalInfo.github}/${repo.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel p-5 rounded-2xl border border-slate-850 bg-[#090b11]/70 hover:border-blue-600/35 transition-all duration-200 block group"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2.5">
                      <div className="flex items-center gap-2">
                        <Folder className="w-4.5 h-4.5 text-blue-500" />
                        <h5 className="text-sm font-bold text-white group-hover:text-blue-500 transition-colors">
                          {repo.name}
                        </h5>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-white transition-colors" />
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed mb-4 min-h-[48px]">
                      {repo.description}
                    </p>

                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-3 border-t border-slate-850/60">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${repo.langColor}`} />
                        <span>{repo.lang}</span>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5" />
                          <span>{repo.stars}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <GitFork className="w-3.5 h-3.5" />
                          <span>{repo.forks}</span>
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
