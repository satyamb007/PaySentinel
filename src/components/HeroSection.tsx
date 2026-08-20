import React from 'react';
import PromptingIsAllYouNeed from './ui/animated-hero-section';

export const HeroSection: React.FC = () => {
  const handleGetStarted = () => {
    const mainSection = document.getElementById('simulator');
    if (mainSection) {
      mainSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-canvas-section relative flex flex-col items-center justify-center">
      {/* Pixelated Canvas Pong Animation (PAYSENTINEL & AI FRAUD PREVENTION) */}
      <PromptingIsAllYouNeed />

      {/* Pixel-Style Rectangular GET STARTED Button directly below subtitle */}
      <div className="absolute z-20 bottom-[16%] sm:bottom-[20%] left-1/2 -translate-x-1/2 flex flex-col items-center">
        <button
          onClick={handleGetStarted}
          className="group relative px-6 py-2.5 sm:px-8 sm:py-3 bg-black hover:bg-black border-2 border-white/70 hover:border-white text-white font-mono text-xs sm:text-sm uppercase tracking-[0.25em] transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-[0_0_12px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.5)] flex items-center justify-center cursor-pointer select-none outline-none focus:outline-none focus:ring-0 active:outline-none"
        >
          <span className="absolute -top-1 -left-1 w-2 h-2 bg-white transition-opacity duration-200 opacity-80 group-hover:opacity-100" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-white transition-opacity duration-200 opacity-80 group-hover:opacity-100" />
          <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-white transition-opacity duration-200 opacity-80 group-hover:opacity-100" />
          <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-white transition-opacity duration-200 opacity-80 group-hover:opacity-100" />

          <span
            className="relative z-10 font-bold tracking-[0.15em] text-white group-hover:text-white transition-colors duration-200 drop-shadow-[0_0_5px_rgba(255,255,255,0.7)] text-[10px] sm:text-xs"
            style={{ fontFamily: "'Press Start 2P', cursive, monospace" }}
          >
            GET STARTED
          </span>
        </button>
      </div>

      {/* Subtle bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none z-10"
        style={{ background: 'linear-gradient(to bottom, transparent, #000000)' }}
      />
    </section>
  );
};

export default HeroSection;
