import React from 'react';
import { 
  User, 
  ShieldAlert, 
  Cpu, 
  FileCode, 
  Sparkles 
} from 'lucide-react';
import { aboutMe } from '../data/portfolio';

const iconMap = {
  ShieldAlert: ShieldAlert,
  Cpu: Cpu,
  FileCode: FileCode,
  Sparkles: Sparkles,
};

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#070709]/40 border-b border-slate-900">
      {/* Background Subtle Accent */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/40 border border-blue-500/20 text-blue-400 text-xs font-mono font-medium mb-3">
            <User className="w-3.5 h-3.5" />
            <span>WHO I AM</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
            {aboutMe.heading}
          </h2>
          <div className="w-12 h-1 bg-blue-600 mt-4 rounded-full" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left: Main Narrative (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800/80">
              <h3 className="text-lg font-bold font-heading text-white mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                <span>My Journey & Philosophy</span>
              </h3>

              <div className="space-y-5 text-slate-350 text-sm sm:text-base leading-relaxed">
                <p>{aboutMe.paragraph1}</p>
                <p>{aboutMe.paragraph2}</p>
                <p>{aboutMe.paragraph3}</p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800/50">
                <p className="text-xs font-mono text-slate-500">
                  // Mindset: Consistent, disciplined learning builds solid software engineers.
                </p>
              </div>
            </div>
          </div>

          {/* Right: 4 Professional Value Cards (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {aboutMe.cards.map((card, index) => {
              const IconComponent = iconMap[card.icon] || Sparkles;
              return (
                <div 
                  key={index} 
                  className="glass-panel glass-panel-hover p-5 rounded-xl border border-slate-800 flex flex-col justify-between min-h-[140px]"
                >
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-850 text-blue-500 w-fit shrink-0 mb-3">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1.5">
                      {card.title}
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
