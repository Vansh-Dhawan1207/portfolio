import React from 'react';
import { Mail, ArrowUp, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolio';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-900 bg-background relative py-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* Brand & Subtitle */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
            <div className="flex items-center gap-2 text-white font-bold font-heading">
              <div className="w-5.5 h-5.5 rounded-lg bg-blue-600 p-[1px] flex items-center justify-center">
                <div className="w-full h-full bg-background rounded-[5px] flex items-center justify-center">
                  <Terminal className="w-2.5 h-2.5 text-blue-500" />
                </div>
              </div>
              <span className="text-sm tracking-wide">
                {personalInfo.name}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-mono">
              Computer Science Engineering Student
            </p>
            <p className="text-[10px] text-slate-600 font-mono">
              Software Engineering • Full-Stack Development • Design
            </p>
          </div>

          {/* Code phrase */}
          <div className="text-xs font-mono text-slate-500 border-l border-r border-slate-800 px-6 py-1 select-none">
            Code • Learn • Build • Improve
          </div>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-blue-500 hover:border-slate-700 transition-all"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-blue-500 hover:border-slate-700 transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="p-2 rounded-xl bg-blue-600 text-white hover:bg-blue-500 shadow-md shadow-blue-900/10 transition-all cursor-pointer group"
            >
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

        </div>

        {/* Copyright Notice */}
        <div className="mt-8 pt-8 border-t border-slate-900 text-center text-[10px] text-slate-600 font-mono">
          <p>© 2026 {personalInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
