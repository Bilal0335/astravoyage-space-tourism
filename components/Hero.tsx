import React from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { SectionId } from '../types';

interface HeroProps {
  scrollToSection: (id: SectionId) => void;
}

export const Hero: React.FC<HeroProps> = ({ scrollToSection }) => {
  return (
    <section id={SectionId.HOME} className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2568&auto=format&fit=crop" 
          alt="Aethelgard Landscape" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-space-900/30 via-space-900/60 to-space-900"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neon-purple/20 via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-neon-cyan/30 bg-neon-cyan/10 backdrop-blur mb-6 animate-pulse">
          <Sparkles className="w-4 h-4 text-neon-cyan" />
          <span className="text-neon-cyan text-sm font-bold tracking-widest">NEW DISCOVERY: SECTOR 7G</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
          DISCOVER <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-white to-neon-purple">
            AETHELGARD
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Experience the universe's first mapped bioluminescent world. Floating islands, singing crystals, and a twilight that never ends. Your journey beyond the stars begins here.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <button 
            onClick={() => scrollToSection(SectionId.PACKAGES)}
            className="px-8 py-4 bg-neon-cyan text-space-900 font-bold rounded hover:bg-cyan-300 transition-all w-full md:w-auto shadow-[0_0_20px_rgba(0,240,255,0.4)]"
          >
            VIEW EXPEDITIONS
          </button>
          <button 
            onClick={() => scrollToSection(SectionId.ABOUT)}
            className="px-8 py-4 border border-white/30 bg-white/5 backdrop-blur hover:bg-white/10 text-white font-bold rounded transition-all w-full md:w-auto"
          >
            EXPLORE THE LORE
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer" onClick={() => scrollToSection(SectionId.ABOUT)}>
        <ChevronDown className="text-white/50 w-10 h-10" />
      </div>
    </section>
  );
};