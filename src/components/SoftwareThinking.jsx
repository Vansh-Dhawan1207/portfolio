import React from 'react';
import { 
  ArrowRight, 
  ArrowDown, 
  HelpCircle, 
  FileText, 
  Code2, 
  ShieldAlert, 
  Wrench, 
  TrendingUp,
  Workflow
} from 'lucide-react';

const steps = [
  { title: "Understand", subtitle: "Problem Scope", icon: HelpCircle },
  { title: "Plan", subtitle: "Design & Specs", icon: FileText },
  { title: "Build", subtitle: "Maintainable Code", icon: Code2 },
  { title: "Test", subtitle: "Verify Logic", icon: ShieldCheck },
  { title: "Debug", subtitle: "Resolve Bottlenecks", icon: Wrench },
  { title: "Improve", subtitle: "Refactor & Polish", icon: TrendingUp }
];

// Fallback for custom check icon in steps
function ShieldCheck(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export default function SoftwareThinking() {
  return (
    <section id="software-thinking" className="py-24 relative overflow-hidden bg-background border-b border-slate-900">
      {/* Background Accent glow */}
      <div className="absolute top-1/2 right-1/4 w-[450px] h-[250px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/40 border border-blue-500/20 text-blue-400 text-xs font-mono font-medium mb-3">
            <Workflow className="w-3.5 h-3.5" />
            <span>ENGINEERING MINDSET</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
            How I Think About Software
          </h2>
          <div className="w-12 h-1 bg-blue-600 mt-4 rounded-full" />
        </div>

        {/* Content Box */}
        <div className="max-w-5xl mx-auto space-y-12">
          
          {/* Engineering Philosophy Text */}
          <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800 text-center max-w-3xl mx-auto bg-[#090b11]/70">
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-light italic">
              « I believe software engineering is more than writing code. It is about understanding the problem, designing a practical solution, writing maintainable code, testing it, learning from mistakes, and continuously improving the result. »
            </p>
          </div>

          {/* Process Flowchart Diagram */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 relative">
            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              return (
                <div key={step.title} className="flex flex-col items-center relative">
                  
                  {/* Step Card */}
                  <div className="w-full flex flex-col items-center p-5 rounded-2xl bg-[#090b11] border border-slate-800 hover:border-blue-600/35 hover:shadow-glow-blue-sm transition-all duration-200 text-center min-h-[145px] justify-between relative group z-10">
                    <span className="absolute top-2.5 right-3 text-[9px] font-mono text-slate-600 font-semibold group-hover:text-blue-500">0{idx + 1}</span>
                    
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-blue-500 shrink-0 group-hover:scale-105 transition-transform">
                      <StepIcon className="w-5 h-5" />
                    </div>

                    <div className="mt-3">
                      <h4 className="text-sm font-bold text-white mb-0.5">{step.title}</h4>
                      <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{step.subtitle}</p>
                    </div>
                  </div>

                  {/* Flow Arrow (only visible between steps on wide screen) */}
                  {idx < steps.length - 1 && (
                    <div className="hidden lg:flex absolute left-[100%] top-1/2 -translate-y-1/2 w-4 items-center justify-center text-slate-700 z-0">
                      <ArrowRight className="w-4 h-4 text-slate-650" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
