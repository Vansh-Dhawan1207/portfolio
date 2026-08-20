import React from 'react';
import { 
  Target, 
  CheckCircle2, 
  ArrowRight, 
  Compass, 
  TrendingUp, 
  Lightbulb, 
  BookOpen,
  ArrowRightLeft
} from 'lucide-react';
import { goalsData, mindsetData } from '../data/portfolio';

const learningSteps = [
  "Data Structures & Algorithms",
  "Java & C++",
  "Frontend Development",
  "Backend Development",
  "Databases & APIs",
  "Full-Stack Development",
  "Software Engineering"
];

export default function Goals() {
  return (
    <section id="goals" className="py-24 relative overflow-hidden bg-background border-b border-slate-900">
      {/* Background Accent */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/40 border border-blue-500/20 text-blue-400 text-xs font-mono font-medium mb-3">
            <Target className="w-3.5 h-3.5" />
            <span>PERSONAL GROWTH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
            Goals & Mindset
          </h2>
          <div className="w-12 h-1 bg-blue-600 mt-4 rounded-full" />
        </div>

        {/* 1. Mindset Quote Card (Section 15) */}
        <div className="max-w-4xl mx-auto text-center mb-24 animate-fadeIn">
          <div className="glass-panel p-8 sm:p-12 rounded-2xl border border-slate-800 bg-[#090b11]/50 relative">
            <span className="text-4xl font-serif text-blue-600/30 absolute top-4 left-6 select-none">“</span>
            
            <p className="text-xl sm:text-2xl font-light text-slate-100 max-w-3xl mx-auto leading-relaxed italic mb-8">
              {mindsetData.quote}
            </p>
            
            <span className="text-4xl font-serif text-blue-600/30 absolute bottom-4 right-6 select-none">”</span>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-xs font-mono text-slate-400 uppercase tracking-widest pt-4 border-t border-slate-800">
              <span>Dedicated to learning</span>
              <span className="hidden sm:inline text-blue-500">•</span>
              <span>Motivated to build</span>
              <span className="hidden sm:inline text-blue-500">•</span>
              <span>Inspired to grow</span>
            </div>
          </div>
        </div>

        {/* 2. Currently Learning Progression (Section 13) */}
        <div className="max-w-4xl mx-auto mb-24">
          <div className="flex flex-col items-center text-center mb-10">
            <h3 className="text-lg font-bold font-heading text-white mb-2 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-500" />
              <span>Learning Progression Path</span>
            </h3>
            <p className="text-xs text-slate-500 font-mono">// A systematic progression of concepts I am practicing and strengthening.</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {learningSteps.map((step, idx, arr) => (
              <React.Fragment key={step}>
                <div className="px-4 py-2.5 rounded-xl bg-[#090b10] border border-slate-800 flex items-center gap-2 shadow-sm">
                  <span className="w-4 h-4 rounded-full bg-slate-900 text-blue-500 text-[10px] font-mono font-bold flex items-center justify-center border border-slate-800">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-semibold text-slate-300">{step}</span>
                </div>
                {idx < arr.length - 1 && (
                  <span className="text-slate-600 font-mono text-sm shrink-0">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* 3. Short Term & Long Term Goals (Section 14) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-stretch">
          
          {/* Left Column: Short-Term List (7 cols) */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800 h-full bg-[#090b11]/70 flex flex-col justify-between">
              <div>
                <h3 className="text-base sm:text-lg font-bold font-heading text-white mb-6 flex items-center gap-2">
                  <Compass className="w-4.5 h-4.5 text-blue-500" />
                  <span>Short-Term Focus Areas</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {goalsData.shortTerm.map((goal, idx) => (
                    <div 
                      key={idx} 
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/50 border border-slate-900 hover:border-slate-800 transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                      <span className="text-xs sm:text-sm text-slate-300 leading-snug">
                        {goal}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Long-Term & Circle Cycle (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Long-Term Goal */}
            <div className="glass-panel p-6 rounded-2xl border border-slate-800 bg-[#090b11]/70 flex-1">
              <h3 className="text-base font-bold font-heading text-white mb-3 flex items-center gap-2">
                <TrendingUp className="w-4.5 h-4.5 text-blue-500" />
                <span>Long-Term Ambition</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                {goalsData.longTerm}
              </p>
            </div>

            {/* Cycle Flow */}
            <div className="glass-panel p-6 rounded-2xl border border-slate-800 bg-[#090b11]/70 flex-1 flex flex-col justify-between">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-4">
                // Cycle of Growth
              </h3>
              <div className="flex items-center justify-around py-2 bg-slate-900/60 border border-slate-800 rounded-xl">
                {goalsData.cycle.map((item, idx, arr) => (
                  <React.Fragment key={item}>
                    <div className="flex flex-col items-center">
                      <span className="text-xs font-bold text-white tracking-wide">{item}</span>
                    </div>
                    {idx < arr.length - 1 && (
                      <span className="text-[10px] text-slate-650 font-mono">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
