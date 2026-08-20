import React from 'react';
import { 
  GraduationCap, 
  Calendar, 
  MapPin, 
  Award, 
  BookOpen,
  CheckCircle2
} from 'lucide-react';
import { educationData } from '../data/portfolio';

const iconMap = {
  GraduationCap: GraduationCap,
  BookOpen: BookOpen,
  Award: Award
};

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-[#070709]/40 border-b border-slate-900">
      {/* Background Glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/40 border border-blue-500/20 text-blue-400 text-xs font-mono font-medium mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC TIMELINE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
            Education
          </h2>
          <div className="w-12 h-1 bg-blue-600 mt-4 rounded-full" />
        </div>

        {/* Timeline Container */}
        <div className="max-w-3xl mx-auto relative pt-4">
          
          {/* Vertical Timeline Track Line */}
          <div className="hidden sm:block absolute left-8 top-4 bottom-4 w-0.5 bg-slate-800" />

          {/* Timeline Nodes */}
          <div className="space-y-8">
            {educationData.map((edu) => {
              const IconComponent = iconMap[edu.icon] || GraduationCap;
              return (
                <div key={edu.id} className="relative sm:pl-20 animate-fadeIn">
                  
                  {/* Node Dot / Icon for Desktop */}
                  <div className="hidden sm:flex absolute left-8 -translate-x-1/2 top-5 w-9 h-9 rounded-full bg-background border-2 border-blue-600 items-center justify-center shadow-md">
                    <IconComponent className="w-4 h-4 text-blue-400" />
                  </div>

                   {/* Card */}
                  <div className="glass-panel glass-panel-hover p-6 sm:p-7 rounded-2xl border border-slate-800">
                    
                    {/* Top Meta Info */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-blue-400">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{edu.status || `Passing Year: ${edu.year}`}</span>
                      </span>

                      {edu.percentage && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-slate-200 bg-[#0d0f17] px-2.5 py-1 rounded-lg border border-slate-800">
                          <Award className="w-3.5 h-3.5 text-blue-500" />
                          <span>Percentage: {edu.percentage}</span>
                        </span>
                      )}
                    </div>

                    {/* Degree Title */}
                    <h3 className="text-lg font-bold font-heading text-white mb-1.5">
                      {edu.degree}
                    </h3>

                    {/* Institution & Location */}
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-400 mb-4">
                      <span className="font-semibold text-slate-300">{edu.institution}</span>
                      {edu.location && (
                        <span className="inline-flex items-center gap-1 text-slate-500 font-mono">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{edu.location}</span>
                        </span>
                      )}
                    </div>

                    {/* Highlights / Specializations */}
                    {edu.highlight && (
                      <div className="pt-3 border-t border-slate-800/40 flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                        <span>Specialization: {edu.highlight}</span>
                      </div>
                    )}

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
