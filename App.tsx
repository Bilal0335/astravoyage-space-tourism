import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PlanetDetails } from './components/PlanetDetails';
import { JourneyMap } from './components/JourneyMap';
import { Packages } from './components/Packages';
import { BookingModal } from './components/BookingModal';
import { AIAssistant } from './components/AIAssistant';
import { SectionId } from './types';
import { Github, Linkedin, Globe } from 'lucide-react';

const App: React.FC = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const scrollToSection = (id: SectionId) => {
    if (id === SectionId.CONTACT) {
      setIsBookingOpen(true);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="bg-space-900 min-h-screen text-white selection:bg-neon-pink selection:text-white overflow-x-hidden">
      <Navbar scrollToSection={scrollToSection} />
      
      <Hero scrollToSection={scrollToSection} />
      
      <PlanetDetails />
      
      <JourneyMap />
      
      <Packages onBook={() => setIsBookingOpen(true)} />

      <footer className="py-12 bg-black border-t border-white/10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
             <span className="text-2xl font-bold tracking-widest text-white">ASTRA<span className="text-neon-cyan">VOYAGE</span></span>
             <p className="text-gray-500 text-sm mt-2">Exploring the unknown since 2030.</p>
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-neon-cyan transition-colors"><Github className="w-6 h-6" /></a>
            <a href="#" className="text-gray-400 hover:text-neon-purple transition-colors"><Linkedin className="w-6 h-6" /></a>
            <a href="#" className="text-gray-400 hover:text-pink-500 transition-colors"><Globe className="w-6 h-6" /></a>
          </div>

          <p className="text-gray-600 text-sm">© 2035 AstraVoyage. All rights reserved.</p>
        </div>
      </footer>

      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      
      <AIAssistant />
    </div>
  );
};

export default App;