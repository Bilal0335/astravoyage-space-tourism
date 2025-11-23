import React from 'react';
import { SectionId, TravelPackage } from '../types';
import { Check } from 'lucide-react';

export const Packages: React.FC<{ onBook: () => void }> = ({ onBook }) => {
  const packages: TravelPackage[] = [
    {
      id: 'scout',
      name: 'The Scout',
      price: '₿ 45,000',
      duration: '2 Weeks on Planet',
      recommended: false,
      features: [
        'Standard Cryo-Pod',
        'Shared Habitation Unit',
        'Guided Group Tours',
        'Basic Hazard Suit',
        'Digital Photo Package'
      ]
    },
    {
      id: 'explorer',
      name: 'The Explorer',
      price: '₿ 85,000',
      duration: '4 Weeks on Planet',
      recommended: true,
      features: [
        'Premium Cryo-Pod',
        'Private Floating Villa',
        'Private Lumari Guide',
        'Advanced Exosuit rental',
        'Holodeck Memories',
        'All-access Biosphere Pass'
      ]
    },
    {
      id: 'pioneer',
      name: 'The Pioneer',
      price: '₿ 150,000',
      duration: '8 Weeks on Planet',
      recommended: false,
      features: [
        'Luxury Stasis Suite',
        'Private Island Estate',
        'Personal Gravity Skiff',
        'VIP Cultural Immersion',
        'Scientific Research Access',
        'Lifetime Membership'
      ]
    }
  ];

  return (
    <section id={SectionId.PACKAGES} className="py-20 bg-space-800 relative">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20 pointer-events-none">
         <div className="absolute top-1/4 -left-10 w-96 h-96 bg-neon-purple blur-[150px] rounded-full"></div>
         <div className="absolute bottom-1/4 -right-10 w-96 h-96 bg-neon-cyan blur-[150px] rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">CHOOSE YOUR <span className="text-neon-pink">EXPEDITION</span></h2>
          <p className="text-gray-400">Flexible payment plans available via Interstellar Credit Union.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg) => (
            <div 
              key={pkg.id}
              className={`relative bg-space-900/80 backdrop-blur border ${pkg.recommended ? 'border-neon-cyan shadow-[0_0_30px_rgba(0,240,255,0.15)]' : 'border-white/10'} rounded-2xl p-8 flex flex-col hover:transform hover:scale-105 transition-all duration-300`}
            >
              {pkg.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon-cyan text-space-900 font-bold px-4 py-1 rounded-full text-sm">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
              <div className="flex items-end gap-1 mb-6">
                <span className="text-4xl font-bold text-neon-purple">{pkg.price}</span>
                <span className="text-gray-500 mb-1">/ person</span>
              </div>
              <p className="text-gray-300 font-medium mb-6 pb-6 border-b border-white/10">{pkg.duration}</p>
              
              <ul className="space-y-4 mb-8 flex-grow">
                {pkg.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-400 text-sm">
                    <Check className="w-5 h-5 text-neon-cyan shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>

              <button 
                onClick={onBook}
                className={`w-full py-3 rounded font-bold transition-all ${pkg.recommended ? 'bg-neon-cyan text-space-900 hover:bg-cyan-300' : 'bg-white/10 text-white hover:bg-white/20'}`}
              >
                SELECT PACKAGE
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};