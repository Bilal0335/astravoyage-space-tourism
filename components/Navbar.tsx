import React, { useState, useEffect } from 'react';
import { Rocket, Menu, X } from 'lucide-react';
import { SectionId } from '../types';

interface NavbarProps {
  scrollToSection: (id: SectionId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ scrollToSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: SectionId.ABOUT, label: 'The Planet' },
    { id: SectionId.JOURNEY, label: 'The Journey' },
    { id: SectionId.PACKAGES, label: 'Packages' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-space-900/80 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => scrollToSection(SectionId.HOME)}
        >
          <Rocket className="w-8 h-8 text-neon-cyan group-hover:animate-pulse" />
          <span className="text-2xl font-bold tracking-widest text-white">ASTRA<span className="text-neon-cyan">VOYAGE</span></span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="text-gray-300 hover:text-neon-cyan transition-colors uppercase tracking-widest text-sm font-medium"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollToSection(SectionId.CONTACT)}
            className="px-6 py-2 bg-neon-purple hover:bg-fuchsia-600 text-white rounded-full font-bold transition-all shadow-[0_0_15px_rgba(188,19,254,0.5)] hover:shadow-[0_0_25px_rgba(188,19,254,0.8)]"
          >
            BOOK NOW
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="text-white" /> : <Menu className="text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-space-900 border-b border-white/10 p-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                scrollToSection(link.id);
                setMobileMenuOpen(false);
              }}
              className="text-left text-gray-300 hover:text-neon-cyan py-2"
            >
              {link.label}
            </button>
          ))}
          <button
             onClick={() => {
                scrollToSection(SectionId.CONTACT);
                setMobileMenuOpen(false);
              }}
            className="w-full py-3 bg-neon-purple text-white rounded font-bold"
          >
            BOOK NOW
          </button>
        </div>
      )}
    </nav>
  );
};