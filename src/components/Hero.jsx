import React from 'react';
import { 
  ArrowRight, 
  FileDown, 
  Mail, 
  Sparkles, 
  MapPin, 
  GraduationCap 
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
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
      className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-grid-pattern bg-radial-glow"
    >
      {/* Ambient background glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-indigo-600/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[250px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          {/* Status Badge */}
          {personalInfo.availableForHire && (
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-medium mb-8 backdrop-blur-md animate-float">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Available for Internships & Full-Time Roles</span>
            </div>
          )}

          {/* Greeting & Name */}
          <div className="space-y-4 mb-6">
            <p className="text-cyan-400 font-mono text-sm sm:text-base tracking-wider uppercase font-semibold flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400 inline" />
              <span>Hi, I'm</span>
            </p>
            
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold font-heading text-white tracking-tight leading-[1.1]">
              <span className="text-white">{personalInfo.name}</span>
            </h1>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-300">
              <span className="text-gradient font-heading">{personalInfo.role}</span>
            </h2>
          </div>

          {/* Short Introduction */}
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed mb-8">
            {personalInfo.tagline}
          </p>

          {/* Location & University chips */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-slate-400 mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800/60 border border-slate-700/60">
              <GraduationCap className="w-4 h-4 text-indigo-400" />
              <span>{personalInfo.college}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800/60 border border-slate-700/60">
              <MapPin className="w-4 h-4 text-cyan-400" />
              <span>{personalInfo.location}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-12 w-full max-w-md">
            {/* View Projects */}
            <button
              onClick={() => scrollToSection('projects')}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 transition-all duration-200 group text-sm sm:text-base cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Download Resume */}
            <a
              href={personalInfo.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-200 bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 hover:border-slate-500 transition-all duration-200 shadow-sm text-sm sm:text-base group"
            >
              <FileDown className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
              <span>Resume</span>
            </a>

            {/* Contact Me */}
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-300 hover:text-white bg-transparent hover:bg-slate-800/50 border border-slate-700/70 hover:border-slate-600 transition-all duration-200 text-sm sm:text-base cursor-pointer"
            >
              <Mail className="w-4 h-4 text-indigo-400" />
              <span>Contact Me</span>
            </button>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono uppercase tracking-widest text-slate-500">Connect:</span>
            <div className="flex items-center gap-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all duration-200 shadow-sm group"
              >
                <GithubIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all duration-200 shadow-sm group"
              >
                <LinkedinIcon className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Send Email"
                className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all duration-200 shadow-sm group"
              >
                <Mail className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
