import React from 'react';
import { 
  Code, 
  Layers, 
  Cpu, 
  Database, 
  Wrench, 
  Palette,
  Terminal,
  ArrowRight,
  ArrowDown
} from 'lucide-react';
import { skillsData } from '../data/portfolio';

// SVG Icons for the Visual Technology section
const TechLogos = {
  "C++": (
    <svg viewBox="0 0 128 128" className="w-6 h-6" fill="currentColor">
      <path d="M64 14c-27.6 0-50 22.4-50 50s22.4 50 50 50 50-22.4 50-50-22.4-50-50-50zm0 88.5c-21.3 0-38.5-17.2-38.5-38.5S42.7 25.5 64 25.5c11.7 0 22.2 5.2 29.4 13.5l-8.6 8.6c-5.1-6.1-12.6-9.7-20.8-9.7-15 0-27.1 12.2-27.1 27.1 0 15 12.2 27.1 27.1 27.1 8.2 0 15.7-3.6 20.8-9.7l8.6 8.6c-7.2 8.3-17.7 13.5-29.4 13.5zM99.5 59.5v5h-5v5h-5v-5h-5v-5h5v-5h5v5h5zm15 0v5h-5v5h-5v-5h-5v-5h5v-5h5v5h5z" />
    </svg>
  ),
  "Java": (
    <svg viewBox="0 0 128 128" className="w-6 h-6" fill="currentColor">
      <path d="M85.7 101.4c-6.1 1.7-12.7 2.3-18.7 1.5-6.8-.9-12.4-4.2-13.4-9.3-.9-4.8 2-8.3 7-10.2 4.4-1.7 9.8-2.6 14.5-3.3 5-.8 10.4-1.4 15.3-2.5 10.6-2.4 17.5-7.7 17.1-16.7-.4-8-6.1-13.1-13.7-16-7-2.7-15.1-3.6-22.5-3.4 3 .8 5.6 1.9 8.1 3.2 5.6 3 9.4 7.2 9.5 13.1.1 5.9-4.7 9.8-10.7 11.2-5.7 1.3-11.8 1.5-17.7 2-6.5.6-13.1 1.4-19.1 4-10.6 4.6-15.9 11.7-13.3 20.9 2.5 8.7 10.8 13.7 20.9 15.4 13.4 2.2 28.1.9 40.5-3.8 2-1 3.5-2 1.4-3.5-1-1-2.4-.6-3.9-.1zM42.2 47.9c10 2 24.3-1.6 30-10.2 1.4-2.1.2-4.1-1.6-4.6-6.6-1.7-14.7.7-19.8 4.4-3.8 2.8-8.5 7.4-8.6 10.4 0 .2 0 .2.2 0zM72 17.8c-.8 2.6-.9 5.5.3 8 1 2.1 2.9 3.5 4.8 4.6 1.3.8 2.5 1.5 2.1 3.1-.3 1.1-1.3 1.8-2.3 2.1-4 1.1-7.8-.5-10.6-3.2-3.1-3-4-8.1-2.6-12.2.3-.9.9-1.9 1.7-2.1 1.2-.4 1.6 1.6 1.6 2.3-3.6 11.5 18 10 14.8 3-1.4-3.1-6-5.8-8.9-8.4-1.3-1.2-2.3-2.9-1.3-4.5 1-.9 2.2.1 2.9.7 4 3.7 9 7.4 10.6 12.6 1.5 4.9.4 10.6-3.2 14.3-2 2-5 3.3-7.7 3.3-4 0-7.7-2.4-9.2-5.9-1.6-3.7-1.1-7.9.6-11.5.7-1.5 1.7-2.9 1.5-4.7-.2-1.5-1.5-2.2-2.8-1.5-3.4 1.8-6.1 5-7.5 8.5-1.5 3.8-1.7 8-.4 11.9z" />
    </svg>
  ),
  "JavaScript": (
    <svg viewBox="0 0 128 128" className="w-6 h-6" fill="currentColor">
      <path d="M0 0h128v128H0z" fill="none" />
      <path d="M117.89 111.45c-2.38 4.7-6.2 8.78-11.46 11.02-6.52 2.76-13.62 2.12-20.25 1.04-6.25-1.02-12.16-3.48-17.75-6.62l3.85-8.52c4.85 2.82 10 5.04 15.35 6.04 4.54.85 9.4.92 13.73-.83 4.2-1.7 6.4-6.38 5.6-10.83-1.18-6.53-7.58-10.37-12.78-13.43-5.75-3.37-11.7-6.42-17.15-10.4-6.32-4.63-11.13-11.5-11.83-19.4-.95-10.64 4.8-21.32 14.15-26.27 8.35-4.42 18.25-4.46 27.24-1.54 5.92 1.93 11.23 5.25 16.14 9.17l-4.57 8c-4.4-3.42-9.43-6.12-14.77-7.56-4.63-1.25-9.72-.94-14.1.84-4.52 1.83-6.9 6.8-6.07 11.52.88 5 5 8.1 8.9 10.3 5.48 3.08 11.17 5.8 16.52 9.25 6.96 4.5 12.87 11.2 13.9 19.64.93 8.44-2.22 17.06-8.22 23.12zM36.14 74.45c.12 6.54 2.1 12.87 5.56 18.23 3.1 4.83 7.55 8.77 12.92 10.97l-4.14 8.24c-7.07-3-12.9-8.15-17-14.47-4.48-6.94-6.86-15-7-23.2V32h10l-.34 42.45z" />
    </svg>
  ),
  "HTML5": (
    <svg viewBox="0 0 128 128" className="w-6 h-6" fill="currentColor">
      <path d="M12.9 14.6l10.1 100.8 41 11.4 41-11.4 10.1-100.8H12.9zm73.9 29.2H42.7l1.7 16.5H85l-3.3 32.7-17.7 4.8-17.7-4.8-1.1-12.4H32.6l2.3 26.2 29.1 8.1 29.1-8.1 4.7-47.5 2.1-15.5H86.8z" />
    </svg>
  ),
  "CSS3": (
    <svg viewBox="0 0 128 128" className="w-6 h-6" fill="currentColor">
      <path d="M12.9 14.6l10.1 100.8 41 11.4 41-11.4 10.1-100.8H12.9zm73.9 29.2H40.2l1.6 16.5h44.1l-3.3 32.7-18.6 5-18.6-5-1.2-12.4h-12.7l2.4 26.2 30.1 8.1 30.1-8.1 4.9-47.5 2.1-15.5h-.8z" />
    </svg>
  ),
  "Node.js": (
    <svg viewBox="0 0 128 128" className="w-6 h-6" fill="currentColor">
      <path d="M64 12.2L20.8 37.1v49.8L64 111.8l43.2-24.9V37.1L64 12.2zm34.2 68.3l-10 5.8-24.2-14V44.5l10-5.8v22l14.2 8.2v11.6zm-10-39.6L64 30.7l-24.2 14v-11.5L64 19.2l24.2 14v7.7zM33.8 80.5V45.7l10-5.8v34.8l24.2 14-10 5.8-24.2-14z" />
    </svg>
  ),
  "Express.js": (
    <svg viewBox="0 0 128 128" className="w-6 h-6" fill="currentColor">
      <path d="M112.5 32H15.5C8 32 2 38 2 45.5v37C2 90 8 96 15.5 96h97c7.5 0 13.5-6 13.5-13.5v-37C126 38 120 32 112.5 32zM35.5 73.5H23v-19h12.5v19zm24.5 0H47.5v-7.5h7.5v-4h-7.5v-7.5H60v19zm24.5-9.5c0 5.2-4.3 9.5-9.5 9.5h-5.5v-19H79c5.2 0 9.5 4.3 9.5 9.5zm27.5 9.5H97.5v-19H112v19zm-38.5-9.5v-4.5h4.5v4.5h-4.5z" />
    </svg>
  ),
  "MongoDB": (
    <svg viewBox="0 0 128 128" className="w-6 h-6" fill="currentColor">
      <path d="M57.6 117.8c-2.3-4.9-4.7-11.4-6.3-17.7-6.2-24.4-.8-47.5 12.7-68 1.1-1.7 2.3-3.4 3.7-5.2.4-.6.8-1.2.9-1.9v88c.8 1.6 1.8 3.1 2.8 4.7 4 6.6 9.3 12.3 14.5 17.9 3.2 3.4.6 4.3-1.6 2.4-7.9-6.8-16.7-13.1-23.7-20.2h-3zm16.7-93.5c6.5 12.2 9.5 25.5 9 39.3-.6 15.6-5.8 29.5-14.7 41.8-.7 1-1.3 2-2 3V21.4c1.1.9 2.1 1.9 3.1 2.9h4.6z" />
    </svg>
  ),
  "MySQL": (
    <svg viewBox="0 0 128 128" className="w-6 h-6" fill="currentColor">
      <path d="M63.7 22.7c-9.1.5-17.8 3.4-24.9 8.2-1.9 1.3-4.1 3.2-5 4.6-2.5 3.9-3.7 8.3-3.6 13.1.2 5.9 2.2 10.9 6.2 15.4 3.5 3.9 8.1 7.2 13 9.3l2.8 1.2-2.1 1c-4.2 2-9 5.2-12 8-5 4.6-7.8 9.9-8.4 15.8-.3 3-.1 5.9.6 8.5l.8 2.8H92V91.2c0-8.7-2.1-15.5-6.6-21-4.7-5.8-11.6-10.1-19.8-12.4l-4.5-1.3 4.1-.7c10.4-1.7 19.3-7.5 25.2-16.2 3.9-5.8 5.6-12.1 4.7-18.3-1-7.1-5.1-13-11.7-16.7-5.8-3.2-13.3-3.4-19.7-.2z" />
    </svg>
  ),
  "Git": (
    <svg viewBox="0 0 128 128" className="w-6 h-6" fill="currentColor">
      <path d="M123.4 56.4L71.6 4.6c-2.7-2.7-7.2-2.7-9.9 0L49.9 16.4l14.9 14.9c3.1-1.1 6.8-.4 9.3 2.1 2.5 2.5 3.2 6.2 2.1 9.3l14.9 14.9c3.1-1.1 6.8-.4 9.3 2.1 3.6 3.6 3.6 9.4 0 13s-9.4 3.6-13 0c-2.5-2.5-3.2-6.2-2.1-9.3L64.5 48.6c-1.1 3.1-.4 6.8 2.1 9.3-2.5-2.5-3.2-6.2-2.1-9.3L49.6 33.7c-3.1 1.1-6.8.4-9.3-2.1-2.5-2.5-3.2-6.2-2.1-9.3L23.3 7.4 4.6 26.1c-2.7 2.7-2.7 7.2 0 9.9l51.8 51.8c2.7 2.7 7.2 2.7 9.9 0l57.1-57.1c2.7-2.7 2.7-7.2 0-9.9z" />
    </svg>
  ),
  "GitHub": (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  ),
  "VS Code": (
    <svg viewBox="0 0 128 128" className="w-6 h-6" fill="currentColor">
      <path d="M109.5 19.3L77.7 2.4c-2.3-1.2-5.1-.4-6.4 1.7L42.5 49.3 22.3 34.6c-1.8-1.3-4.4-1.1-6 .6L1.8 51.5c-2.3 2.5-2.3 6.3 0 8.8l16.1 17.5c1.6 1.7 4.1 2 6 .7l20.1-14.7 28.8 45.2c1.3 2.1 4.1 2.9 6.4 1.7l31.8-16.9c2.3-1.2 3.8-3.6 3.8-6.3V25.6c0-2.7-1.5-5.1-3.8-6.3zm-38 78L48 64l23.5-33.3v66.6zM96 90.7V37.3l12.5 6.6v40.2L96 90.7z" />
    </svg>
  ),
  "Photoshop": (
    <svg viewBox="0 0 128 128" className="w-6 h-6" fill="currentColor">
      <path d="M128 0H0v128h128V0z" fill="#001d26" />
      <path d="M26.2 41.5h16.3c10.4 0 17 5 17 14.1 0 9.7-7.4 14.1-18 14.1H35.8v22.8H26.2V41.5zm9.6 20.3h6c5 0 8.2-2.1 8.2-6.5 0-4.1-3-5.8-8.2-5.8h-6v12.3zm47.2 16.5c0 5 3.9 8.2 9.6 8.2 4.4 0 7.4-1.6 9-3.2l5.3 5.9c-3.2 3.9-8.4 5.9-15.1 5.9-11.4 0-18.4-7.5-18.4-17 0-9.8 7.3-17.6 18.7-17.6 6.3 0 11.2 2 13.9 5.3l-5.1 6.1c-1.8-2-4.8-3.4-8.4-3.4-5.6-.1-9.6 3.4-9.6 9.9z" fill="#00c8ff" />
    </svg>
  )
};

const categoryIcons = {
  "Programming Languages": Code,
  "Frontend Development": Layers,
  "Backend / Full-Stack": Cpu,
  "Databases": Database,
  "Computer Science": Cpu,
  "Tools": Wrench,
  "Design": Palette
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-background border-b border-slate-900">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[550px] h-[350px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/40 border border-blue-500/20 text-blue-400 text-xs font-mono font-medium mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>TECHNICAL EXPERTISE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
            Technical Skills
          </h2>
          <div className="w-12 h-1 bg-blue-600 mt-4 rounded-full" />
        </div>

        {/* Grouped Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {skillsData.categories.map((category) => {
            const CatIcon = categoryIcons[category.name] || Code;
            return (
              <div 
                key={category.name} 
                className="glass-panel p-6 rounded-2xl border border-slate-800 flex flex-col justify-between"
              >
                <div>
                  {/* Category Title */}
                  <div className="flex items-center gap-3 mb-5 pb-3 border-b border-slate-800/40">
                    <div className="p-2.5 rounded-lg bg-[#0e1324] border border-slate-800 text-blue-500">
                      <CatIcon className="w-4.5 h-4.5" />
                    </div>
                    <h3 className="text-base font-bold font-heading text-white">
                      {category.name}
                    </h3>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-3">
                    {category.skills.map((skill) => (
                      <div 
                        key={skill.name} 
                        className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/40 border border-slate-900 hover:border-slate-800 transition-colors"
                      >
                        <span className="text-xs sm:text-sm font-medium text-slate-300">
                          {skill.name}
                        </span>
                        <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-blue-400 bg-blue-650/5 border border-blue-600/20 px-2.5 py-0.5 rounded-md">
                          {skill.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Visual Technology Section (Logos Grid) */}
        <div className="mb-24">
          <div className="flex flex-col items-center text-center mb-10">
            <h3 className="text-xl font-bold font-heading text-white mb-2">Technologies & Tooling</h3>
            <p className="text-xs text-slate-400 max-w-md">Compact view of core technologies and software development environments I interact with.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {Object.keys(TechLogos).map((tech) => (
              <div 
                key={tech} 
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#090b10] border border-slate-800 text-slate-300 hover:text-white hover:border-blue-600/40 hover:shadow-glow-blue-sm transition-all duration-200"
              >
                <span className="text-slate-400 group-hover:text-blue-500">{TechLogos[tech]}</span>
                <span className="text-xs font-mono font-semibold tracking-wide">{tech}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Full-Stack Journey flowchart */}
        <div className="max-w-4xl mx-auto pt-6 border-t border-slate-800/40">
          <div className="flex flex-col items-center text-center mb-10">
            <h3 className="text-xl font-bold font-heading text-white mb-2">My Full-Stack Journey</h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
              I'm developing my skills across the full application stack — from designing interfaces and writing frontend logic to understanding APIs, backend systems, databases, and application deployment.
            </p>
          </div>

          {/* Flow Blocks */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2 px-4 py-6 bg-[#090b10]/60 border border-slate-800 rounded-2xl">
            {[
              { title: "Frontend", desc: "User Interfaces" },
              { title: "APIs", desc: "REST Integration" },
              { title: "Backend", desc: "Server Logic" },
              { title: "Database", desc: "Data Storage" },
              { title: "Deployment", desc: "Hosting Concepts" }
            ].map((step, idx, arr) => (
              <React.Fragment key={step.title}>
                {/* Step Box */}
                <div className="flex-1 flex flex-col items-center p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-center w-full max-w-[150px] shadow-sm hover:border-blue-600/20 transition-colors">
                  <span className="text-[10px] font-mono text-blue-500 font-bold mb-1">0{idx + 1}</span>
                  <span className="text-xs font-bold text-white mb-0.5">{step.title}</span>
                  <span className="text-[9px] text-slate-500 font-mono uppercase tracking-wider">{step.desc}</span>
                </div>

                {/* Arrow */}
                {idx < arr.length - 1 && (
                  <div className="text-slate-650 flex items-center justify-center shrink-0">
                    <ArrowRight className="hidden md:block w-4 h-4 text-slate-600" />
                    <ArrowDown className="block md:hidden w-4 h-4 text-slate-600" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
