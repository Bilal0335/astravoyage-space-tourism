import React from 'react';
import { SectionId } from '../types';
import { Cloud, Mountain, Users, Wind } from 'lucide-react';

export const PlanetDetails: React.FC = () => {
  const features = [
    {
      icon: <Mountain className="w-8 h-8 text-neon-purple" />,
      title: "Floating Geography",
      description: "Massive continents suspended in mid-air by powerful geomagnetic anomalies in the planet's core. Waterfalls cascade into the eternal mists below."
    },
    {
      icon: <Cloud className="w-8 h-8 text-neon-cyan" />,
      title: "Eternal Twilight",
      description: "Aethelgard is tidally locked in a nebular shadow. The only light comes from the trillion distinct species of bioluminescent flora and fungi."
    },
    {
      icon: <Users className="w-8 h-8 text-pink-500" />,
      title: "The Lumari",
      description: "Meet the translucent, telepathic inhabitants. Their cities are grown from crystal, not built. Learn their songs of history."
    },
    {
      icon: <Wind className="w-8 h-8 text-blue-400" />,
      title: "Stardust Showers",
      description: "Every 14 hours, the atmosphere interacts with orbital dust rings, creating a harmless but dazzling rain of glittering light."
    }
  ];

  return (
    <section id={SectionId.ABOUT} className="py-20 bg-space-900 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">THE WORLD OF <span className="text-neon-purple">AETHELGARD</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A place where physics bows to beauty. Our scouts have spent 5 years ensuring the safety of these mesmerizing landscapes for human visitors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-space-800/50 border border-white/5 p-8 rounded-2xl hover:border-neon-cyan/50 transition-all duration-300 hover:-translate-y-2 group">
              <div className="mb-4 bg-space-700/50 w-16 h-16 rounded-full flex items-center justify-center group-hover:bg-space-700 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Visual Feature */}
        <div className="mt-24 bg-space-800/30 rounded-3xl overflow-hidden border border-white/10 flex flex-col md:flex-row">
          <div className="md:w-1/2 h-64 md:h-auto min-h-[400px] relative bg-space-800">
             <img 
              src="https://images.unsplash.com/photo-1564347288827-3e4293543e07?q=80&w=2588&auto=format&fit=crop" 
              alt="Glowing Forest" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-space-900/80 to-transparent md:bg-gradient-to-r md:from-transparent md:to-space-900/90"></div>
          </div>
          <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
            <h3 className="text-3xl font-bold text-white mb-4">Immersive Xenobiology</h3>
            <p className="text-gray-300 mb-6">
              Unlike Mars or the Moon, Aethelgard is alive. The trees hum with low-frequency energy. The water glows when touched. It is a responsive ecosystem that welcomes respectful visitors.
            </p>
            <div className="flex gap-4">
              <div className="text-center">
                <span className="block text-3xl font-bold text-neon-cyan">0.8g</span>
                <span className="text-xs text-gray-500 uppercase tracking-wider">Gravity</span>
              </div>
              <div className="w-px bg-white/10"></div>
              <div className="text-center">
                <span className="block text-3xl font-bold text-neon-purple">18°C</span>
                <span className="text-xs text-gray-500 uppercase tracking-wider">Avg Temp</span>
              </div>
              <div className="w-px bg-white/10"></div>
              <div className="text-center">
                <span className="block text-3xl font-bold text-pink-500">98%</span>
                <span className="text-xs text-gray-500 uppercase tracking-wider">O2 Safe</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};