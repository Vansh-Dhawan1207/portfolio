import React from 'react';
import { Palette, PenTool, Image, Layers, Sparkles } from 'lucide-react';

const creativeTags = [
  "Adobe Photoshop",
  "Digital Posters",
  "Social Media Design",
  "UI/UX Concepts",
  "Visual Design"
];

const galleryPlaceholders = [
  {
    title: "Digital Poster Concept",
    category: "Photoshop Design",
    description: "Creative visual poster layout featuring layered lighting and vector blends.",
    gradient: "from-blue-600/20 to-slate-900"
  },
  {
    title: "UI/UX Dashboard",
    category: "Digital Design",
    description: "Minimalist desktop web application dashboard concept focus on user experience.",
    gradient: "from-blue-700/20 to-slate-900"
  },
  {
    title: "Social Media Artwork",
    category: "Visual Layout",
    description: "High-contrast promotional graphical assets designed for community reach.",
    gradient: "from-slate-800/80 to-slate-900"
  },
  {
    title: "Creative Banner",
    category: "Brand Design",
    description: "Professional typography placement matching modern brand guidelines.",
    gradient: "from-blue-800/20 to-slate-900"
  }
];

export default function DesignCreative() {
  return (
    <section id="design-creative" className="py-24 relative overflow-hidden bg-[#070709]/40 border-b border-slate-900">
      {/* Background Accent */}
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-650/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Creative Narrative (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/40 border border-blue-500/20 text-blue-400 text-xs font-mono font-medium">
                <PenTool className="w-3.5 h-3.5" />
                <span>DESIGN & CREATIVITY</span>
              </div>
              <h2 className="text-3xl font-extrabold font-heading text-white tracking-tight">
                Design & Creativity
              </h2>
              <div className="w-12 h-1 bg-blue-600 rounded-full" />
            </div>

            <p className="text-slate-350 text-sm sm:text-base leading-relaxed">
              Alongside programming, I enjoy digital design and creative work. My interest in design helps me think about software not only from a technical perspective but also from the user's perspective.
            </p>

            {/* List of creative skills */}
            <div className="flex flex-wrap gap-2 pt-2">
              {creativeTags.map((tag) => (
                <span 
                  key={tag} 
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-850 text-xs text-slate-300 font-mono font-semibold"
                >
                  <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                  <span>{tag}</span>
                </span>
              ))}
            </div>

            <p className="text-xs font-mono text-slate-500">
              // Creative suite: Actively using Adobe Photoshop and visual layouts to communicate ideas.
            </p>
          </div>

          {/* Right Column: Visual Asymmetric Gallery Grid (7 cols) */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {galleryPlaceholders.map((item, index) => (
                <div 
                  key={index}
                  className="glass-panel group overflow-hidden rounded-2xl border border-slate-850 p-6 flex flex-col justify-between min-h-[160px] bg-[#090b11]/80 hover:border-blue-600/35 transition-all duration-300 relative"
                >
                  {/* Subtle color highlight in top right */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-600/5 to-transparent rounded-bl-full pointer-events-none group-hover:from-blue-600/10 transition-colors" />

                  <div className="space-y-3">
                    <span className="text-[10px] font-mono text-blue-500 font-bold uppercase tracking-wider">
                      {item.category}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-blue-500 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-450 leading-relaxed max-w-[240px]">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 flex items-center justify-between border-t border-slate-800/40 mt-4">
                    <span className="text-[9px] font-mono text-slate-500 tracking-widest uppercase">
                      Placeholder card
                    </span>
                    <Image className="w-4 h-4 text-slate-600 group-hover:text-blue-500 group-hover:scale-110 transition-all duration-200" />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
