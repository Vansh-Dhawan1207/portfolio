import React from 'react';
import { 
  ArrowRight, 
  FileDown, 
  Sparkles, 
  MapPin, 
  GraduationCap, 
  Terminal,
  Code
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { personalInfo } from '../data/portfolio';

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-grid-pattern bg-radial-glow"
    >
      {/* Background glow elements */}
      <div className="absolute top-1/4 left-1/4 w-[380px] h-[380px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-1/3 right-1/4 w-[280px] h-[280px] bg-cyan-600/10 rounded-full blur-[80px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6 animate-fadeIn">
            
            {/* Super 60 Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/30 border border-blue-500/20 text-blue-400 text-xs font-mono font-medium backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>{personalInfo.highlight}</span>
            </div>

            {/* Greeting & Name */}
            <div className="space-y-3">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-none">
                I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-400 to-cyan-400 drop-shadow-sm">{personalInfo.name}</span>
              </h1>
              <p className="text-lg sm:text-xl font-mono text-blue-400 font-semibold tracking-wide flex items-center gap-2">
                <Terminal className="w-4 h-4 inline text-cyan-400" />
                <span>{personalInfo.role}</span>
              </p>
            </div>

            {/* Main Tagline & Secondary Statement */}
            <div className="space-y-4 max-w-2xl">
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-light">
                {personalInfo.tagline}
              </p>
              <p className="text-sm font-mono text-slate-500 border-l-2 border-indigo-500/40 pl-3.5 py-0.5">
                « {personalInfo.taglineSecondary} »
              </p>
            </div>

            {/* Location & SVIET Chips */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0e1324]/50 border border-slate-800 text-xs text-slate-400 font-mono">
                <GraduationCap className="w-3.5 h-3.5 text-blue-500" />
                <span>SVIET Banur</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0e1324]/50 border border-slate-800 text-xs text-slate-400 font-mono">
                <MapPin className="w-3.5 h-3.5 text-blue-500" />
                <span>{personalInfo.location}</span>
              </div>
            </div>

            {/* Action Buttons & Links */}
            <div className="flex flex-wrap items-center gap-4 pt-4 w-full sm:w-auto">
              {/* View Projects */}
              <button
                onClick={() => scrollToSection('projects')}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/30 transition-all duration-200 group text-sm cursor-pointer"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Download Resume */}
              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-200 bg-[#0e1324]/50 hover:bg-slate-800/60 border border-slate-800 hover:border-slate-700 transition-all duration-200 text-sm group"
              >
                <FileDown className="w-4 h-4 text-blue-500 group-hover:scale-110 transition-transform" />
                <span>Download Resume</span>
              </a>

              {/* GitHub secondary link */}
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1 py-2 text-xs font-mono text-slate-400 hover:text-white transition-colors duration-200 sm:ml-2 group"
              >
                <GithubIcon className="w-4 h-4 mr-1 text-slate-500 group-hover:text-white" />
                <span>GitHub</span>
                <span className="group-hover:translate-x-0.5 transition-transform">→</span>
              </a>
            </div>

          </div>

          {/* Right Column: Profile Image Layout (5 cols) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end animate-fadeIn select-none">
            <div className="relative w-full max-w-[340px] aspect-square rounded-2xl p-[1px] bg-gradient-to-tr from-blue-500 via-indigo-500 to-cyan-500 shadow-2xl shadow-blue-900/10 group">
              
              {/* Outer floating ornament */}
              <div className="absolute -top-3 -right-3 w-8 h-8 rounded-lg bg-slate-900 border border-blue-500/40 flex items-center justify-center text-blue-400 shadow-md shadow-blue-500/5 animate-float">
                <Code className="w-4 h-4" />
              </div>

              <div className="absolute -bottom-3 -left-3 px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-400 flex items-center gap-1.5 shadow-md">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping"></span>
                <span>Active Learner</span>
              </div>

              {/* Profile Card Body */}
              <div className="w-full h-full rounded-2xl bg-slate-950 overflow-hidden flex flex-col items-center justify-center p-6 border border-slate-800 relative">
                
                {/* Simulated IDE / Card interface */}
                <div className="absolute top-0 left-0 right-0 h-8 bg-slate-900/60 border-b border-slate-800/40 px-3 flex items-center justify-between">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-800"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-800"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-800"></span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">profile.jsx</span>
                </div>

                {/* Styled Professional Avatar Graphic */}
                <div className="w-40 h-40 rounded-full bg-slate-900 border-2 border-slate-800/80 flex items-center justify-center overflow-hidden mb-4 mt-4 shadow-inner relative group-hover:border-blue-600/40 transition-all duration-300">
                  <img 
                    src="/profile.jpg" 
                    alt="Vansh Dhawan" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      const fallback = e.target.nextSibling;
                      if (fallback) fallback.classList.remove('hidden');
                    }}
                  />
                  {/* SVG Fallback */}
                  <svg 
                    viewBox="0 0 100 100" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="hidden w-28 h-28 text-slate-500 mt-4 group-hover:scale-105 transition-transform duration-500"
                  >
                    <path 
                      d="M50 50C59.3888 50 67 42.3888 67 33C67 23.6112 59.3888 16 50 16C40.6112 16 33 23.6112 33 33C33 42.3888 40.6112 50 50 50Z" 
                      fill="url(#avatar-grad)" 
                    />
                    <path 
                      d="M74.9 76.5C70.6 65.5 61 58 50 58C39 58 29.4 65.5 25.1 76.5C23.6 80.2 26.3 84 30.3 84H69.7C73.7 84 76.4 80.2 74.9 76.5Z" 
                      fill="url(#avatar-grad-body)" 
                    />
                    <defs>
                      <linearGradient id="avatar-grad" x1="50" y1="16" x2="50" y2="50" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#e2e8f0" />
                        <stop offset="1" stopColor="#94a3b8" />
                      </linearGradient>
                      <linearGradient id="avatar-grad-body" x1="50" y1="58" x2="50" y2="84" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#6366f1" stopOpacity="0.5" />
                        <stop offset="1" stopColor="#3b82f6" stopOpacity="0.1" />
                      </linearGradient>
                    </defs>
                  </svg>
                  {/* Floating particles */}
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-600/5 to-transparent pointer-events-none" />
                </div>

                <div className="text-center">
                  <h3 className="text-sm font-bold text-slate-200 tracking-wide">{personalInfo.name}</h3>
                  <p className="text-[10px] font-mono text-slate-500 mt-0.5">CSE Student • Full-Stack Developer • Designer</p>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
