import React from 'react';
import { Award, ShieldCheck, Target, ArrowRight } from 'lucide-react';
import { super60Data } from '../data/portfolio';

export default function Super60() {
  return (
    <section id="super60" className="py-20 relative overflow-hidden bg-background border-b border-slate-900">
      {/* Background Accent Grid / Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[280px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="max-w-4xl mx-auto">
          
          {/* Card Wrapper */}
          <div className="relative rounded-2xl p-[1px] bg-gradient-to-r from-blue-600/30 via-slate-800 to-slate-800 shadow-xl shadow-blue-950/10">
            <div className="bg-[#090b11] rounded-2xl p-8 sm:p-10 border border-slate-900 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
              
              {/* Background watermark */}
              <div className="absolute -right-8 -bottom-8 opacity-[0.02] text-white select-none pointer-events-none">
                <Award className="w-56 h-56" />
              </div>

              {/* Icon Container */}
              <div className="w-20 h-20 rounded-2xl bg-blue-600/10 border border-blue-600/25 flex items-center justify-center text-blue-500 shrink-0 shadow-inner">
                <Award className="w-10 h-10" />
              </div>

              {/* Text / Core Copy */}
              <div className="space-y-4 flex-1">
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#12182b] border border-blue-600/20 text-blue-400 text-xs font-mono font-medium">
                    SVIET COHORT
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white tracking-tight">
                    {super60Data.heading}
                  </h2>
                  <p className="text-sm font-semibold text-slate-300">
                    {super60Data.badge}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-light">
                  {super60Data.description}
                </p>

                {/* Sub-elements illustrating the focus areas */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  <div className="flex items-center gap-2.5 text-xs text-slate-400">
                    <ShieldCheck className="w-4 h-4 text-blue-500 shrink-0" />
                    <span>Selected Academic Cohort</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-400">
                    <Target className="w-4 h-4 text-blue-500 shrink-0" />
                    <span>Focus on Core Skills & Discipline</span>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
