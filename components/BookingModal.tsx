import React, { useState } from 'react';
import { X, Rocket } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-space-800 border border-white/20 rounded-2xl w-full max-w-lg p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
          <X className="w-6 h-6" />
        </button>

        {!submitted ? (
          <>
            <div className="flex items-center gap-2 mb-6">
              <Rocket className="text-neon-purple" />
              <h3 className="text-2xl font-bold text-white">Secure Your Seat</h3>
            </div>
            <p className="text-gray-400 mb-6">
              Fill out the form below to initiate the pre-qualification process for orbital travel.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-400 text-sm mb-1">Traveler Name</label>
                <input type="text" required className="w-full bg-space-900 border border-white/10 rounded p-3 text-white focus:border-neon-cyan focus:outline-none" placeholder="Major Tom" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Email Frequency</label>
                <input type="email" required className="w-full bg-space-900 border border-white/10 rounded p-3 text-white focus:border-neon-cyan focus:outline-none" placeholder="tom@groundcontrol.com" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Preferred Departure Quarter</label>
                <select className="w-full bg-space-900 border border-white/10 rounded p-3 text-white focus:border-neon-cyan focus:outline-none">
                  <option>Q1 2035</option>
                  <option>Q2 2035</option>
                  <option>Q3 2035</option>
                </select>
              </div>
              <button type="submit" className="w-full py-4 bg-gradient-to-r from-neon-purple to-pink-600 text-white font-bold rounded mt-4 hover:opacity-90 transition-opacity">
                REQUEST BOOKING
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-10">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Rocket className="w-10 h-10 text-green-500 animate-bounce" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Transmission Received!</h3>
            <p className="text-gray-400">Our coordinates have been sent to your comms device. Prepare for liftoff.</p>
          </div>
        )}
      </div>
    </div>
  );
};