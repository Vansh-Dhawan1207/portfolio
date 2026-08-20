import React from 'react';
import { 
  GraduationCap, 
  Calendar, 
  MapPin, 
  Award, 
  CheckCircle2 
} from 'lucide-react';
import { educationData } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-slate-950/40">
      {/* Background Glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-400 text-xs font-mono font-medium mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
            Education & <span className="text-gradient">Qualifications</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-xl">
            My academic foundation and coursework in computer science and software development.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto relative">
          
          {/* Vertical Timeline Track Line */}
          <div className="hidden sm:block absolute left-8 top-4 bottom-4 w-0.5 bg-gradient-to-b from-blue-500 via-indigo-500 to-slate-800" />

          {/* Timeline Nodes */}
          <div className="space-y-8">
            {educationData.map((edu, idx) => (
              <div key={edu.id} className="relative sm:pl-20">
                
                {/* Node Dot / Icon for Desktop */}
                <div className="hidden sm:flex absolute left-4 -translate-x-1/2 top-6 w-8 h-8 rounded-full bg-slate-900 border-2 border-indigo-500 items-center justify-center shadow-glow-sm">
                  <GraduationCap className="w-4 h-4 text-cyan-400" />
                </div>

                {/* Card */}
                <div className="glass-panel glass-panel-hover p-6 sm:p-7 rounded-2xl border border-slate-800/80">
                  
                  {/* Top Meta Info */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-cyan-400">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{edu.duration}</span>
                    </span>

                    {edu.gpa && (
                      <span className="inline-flex items-center gap-1 text-xs font-mono font-medium text-slate-300 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 self-start sm:self-auto">
                        <Award className="w-3.5 h-3.5 text-amber-400" />
                        <span>{edu.gpa}</span>
                      </span>
                    )}
                  </div>

                  {/* Degree Title */}
                  <h3 className="text-lg sm:text-xl font-bold font-heading text-white mb-1.5">
                    {edu.degree}
                  </h3>

                  {/* Institution & Location */}
                  <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-400 mb-4">
                    <span className="font-medium text-slate-300">{edu.institution}</span>
                    {edu.location && (
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{edu.location}</span>
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  {edu.description && (
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                      {edu.description}
                    </p>
                  )}

                  {/* Achievements / Key Points */}
                  {edu.achievements && edu.achievements.length > 0 && (
                    <div className="pt-3 border-t border-slate-800/80 space-y-2">
                      {edu.achievements.map((item, itemIdx) => (
                        <div key={itemIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
