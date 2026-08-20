import React, { useState } from 'react';
import { 
  Code, 
  Layers, 
  Wrench, 
  CheckCircle, 
  Terminal, 
  Cpu, 
  Coffee, 
  FileCode, 
  FileCode2, 
  Atom, 
  Palette, 
  Layout, 
  Sparkles, 
  Smartphone, 
  GitBranch, 
  Flame,
  Database,
  Zap
} from 'lucide-react';
import { GithubIcon, FigmaIcon } from './Icons';
import { skillsData } from '../data/portfolio';

const iconMap = {
  Code: Code,
  Terminal: Terminal,
  Cpu: Cpu,
  Coffee: Coffee,
  FileCode: FileCode,
  FileCode2: FileCode2,
  Atom: Atom,
  Palette: Palette,
  Layout: Layout,
  Sparkles: Sparkles,
  Smartphone: Smartphone,
  GitBranch: GitBranch,
  Github: GithubIcon,
  Figma: FigmaIcon,
  Flame: Flame,
  Database: Database,
  Zap: Zap,
  CheckCircle: CheckCircle,
};

const categoryIcons = {
  Languages: Code,
  Frontend: Layers,
  'Tools & Ecosystem': Wrench,
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState('All');

  const categories = ['All', ...skillsData.categories.map((cat) => cat.name)];

  const displayedCategories =
    activeTab === 'All'
      ? skillsData.categories
      : skillsData.categories.filter((cat) => cat.name === activeTab);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-950/40">
      {/* Subtle background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-cyan-600/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-medium mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>TECHNICAL EXPERTISE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
            Skills & <span className="text-gradient-cyan">Technologies</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-xl">
            A curated inventory of programming languages, libraries, and tools I use to build scalable web applications.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8 p-1.5 bg-slate-900/80 rounded-2xl border border-slate-800 backdrop-blur-md">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  activeTab === cat
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md shadow-cyan-500/10 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Categories & Skills Grid */}
        <div className="space-y-12">
          {displayedCategories.map((category) => {
            const CatIcon = categoryIcons[category.name] || Layers;
            return (
              <div key={category.name} className="space-y-4">
                
                {/* Category Title Header */}
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-slate-800/80 border border-slate-700/60 text-cyan-400">
                    <CatIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-heading text-white">
                      {category.name}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Skill Cards Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
                  {category.skills.map((skill) => {
                    const SkillIcon = iconMap[skill.icon] || Code;
                    return (
                      <div
                        key={skill.name}
                        className="glass-panel glass-panel-hover p-4 rounded-xl border border-slate-800/80 flex flex-col justify-between gap-3 group"
                      >
                        <div className="flex items-center justify-between">
                          <div className="w-10 h-10 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-center text-cyan-400 group-hover:text-white group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-cyan-600 transition-all duration-300 shadow-sm">
                            <SkillIcon className="w-5 h-5" />
                          </div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 px-2 py-0.5 rounded-md bg-slate-900/80 border border-slate-800/60">
                            {skill.level}
                          </span>
                        </div>

                        <div>
                          <h4 className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
                            {skill.name}
                          </h4>
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
