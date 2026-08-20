import React from 'react';
import { 
  User, 
  BookOpen, 
  Code2, 
  Sparkles, 
  Target, 
  Zap, 
  GraduationCap, 
  CheckCircle2,
  Award,
  Trophy
} from 'lucide-react';
import { personalInfo, aboutMe } from '../data/portfolio';

const iconMap = {
  Code2: Code2,
  Zap: Zap,
  GraduationCap: GraduationCap,
  Award: Award,
  Trophy: Trophy,
};

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background Subtle Accent */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-500/30 text-indigo-400 text-xs font-mono font-medium mb-3">
            <User className="w-3.5 h-3.5" />
            <span>ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
            Engineering with <span className="text-gradient">Passion & Purpose</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-xl">
            A look into my academic background, technical focus areas, and engineering principles.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Narrative - Left Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800/80">
              <h3 className="text-xl font-bold font-heading text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                <span>Who I Am</span>
              </h3>

              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                {aboutMe.summary.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Detailed Breakdown Tags */}
              <div className="mt-8 pt-6 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                  <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono uppercase font-semibold mb-1">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Education Focus</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300">
                    {aboutMe.whatImStudying}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                  <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase font-semibold mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Currently Learning</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300">
                    {aboutMe.currentlyLearning}
                  </p>
                </div>
              </div>

              {/* Career Goals & Project Types */}
              <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-blue-950/40 via-indigo-950/30 to-transparent border border-blue-800/30">
                <div className="flex items-center gap-2 text-blue-400 text-xs font-mono uppercase font-semibold mb-1">
                  <Target className="w-3.5 h-3.5" />
                  <span>Career Ambition & Projects</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {aboutMe.careerGoals} I focus on developing {aboutMe.projectTypes.toLowerCase()}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Highlight Cards & Technical Interests (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Technical Interests Card */}
            <div className="glass-panel p-6 rounded-2xl border border-slate-800/80">
              <h3 className="text-base font-bold font-heading text-white mb-4 flex items-center gap-2">
                <Code2 className="w-4 h-4 text-cyan-400" />
                <span>Technical Interests</span>
              </h3>
              
              <ul className="space-y-2.5">
                {aboutMe.technicalInterests.map((interest, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Engineering Values Highlights */}
            <div className="space-y-3">
              {aboutMe.highlights.map((highlight, index) => {
                const IconComponent = iconMap[highlight.icon] || Sparkles;
                return (
                  <div 
                    key={index} 
                    className="glass-panel glass-panel-hover p-4 sm:p-5 rounded-xl border border-slate-800/80 flex items-start gap-3.5"
                  >
                    <div className="p-2.5 rounded-lg bg-gradient-to-br from-blue-600/20 to-indigo-600/20 border border-blue-500/20 text-cyan-400 shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white mb-1">
                        {highlight.title}
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
