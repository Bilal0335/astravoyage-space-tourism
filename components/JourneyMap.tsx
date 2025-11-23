import React from 'react';
import { SectionId } from '../types';
import { CheckCircle2 } from 'lucide-react';

export const JourneyMap: React.FC = () => {
  const steps = [
    {
      title: "Pre-Flight Training",
      desc: "3 days at our lunar base. Gravity acclimation and cultural etiquette classes.",
      time: "T-minus 1 Week"
    },
    {
      title: "Boarding The Aurora",
      desc: "Enter your luxury cryo-suite aboard our flagship cruiser. Features VR entertainment and gourmet nutrient synthesis.",
      time: "Day 0"
    },
    {
      title: "The Warp Jump",
      desc: "Engage hyper-drive. You will sleep for the 3-week transit, waking up fully refreshed.",
      time: "Day 1 - Day 21"
    },
    {
      title: "Arrival & Descent",
      desc: "Shuttle descent to 'Haven's Peak', the main floating island resort. Welcome ceremony by Lumari elders.",
      time: "Day 22"
    }
  ];

  return (
    <section id={SectionId.JOURNEY} className="py-20 bg-space-900 border-t border-white/5">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-white text-center mb-16">YOUR JOURNEY <span className="text-neon-cyan">TIMELINE</span></h2>
        
        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-6 mb-12 last:mb-0 relative">
              {/* Line connector */}
              {index !== steps.length - 1 && (
                <div className="absolute left-[19px] top-10 bottom-[-48px] w-0.5 bg-gradient-to-b from-neon-cyan to-transparent opacity-30"></div>
              )}
              
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-space-800 border border-neon-cyan flex items-center justify-center shadow-[0_0_10px_rgba(0,240,255,0.3)]">
                  <CheckCircle2 className="w-5 h-5 text-neon-cyan" />
                </div>
              </div>
              
              <div className="pt-1">
                <div className="flex items-baseline gap-4 mb-2">
                  <h3 className="text-2xl font-bold text-white">{step.title}</h3>
                  <span className="text-neon-purple font-mono text-sm">{step.time}</span>
                </div>
                <p className="text-gray-400">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};