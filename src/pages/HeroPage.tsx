import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PromptingIsAllYouNeed from '../components/ui/animated-hero-section';

export const HeroPage: React.FC = () => {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      navigate('/platform');
    }, 450);
  };

  return (
    <div className="hero-canvas-section relative flex flex-col items-center justify-center bg-black min-h-screen">
      {/* Page 1: Pixelated Canvas Pong Animation & Pixel Button */}
      <PromptingIsAllYouNeed onGetStarted={handleGetStarted} />

      {/* Smooth Retro Screen Transition Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-black pointer-events-none transition-opacity duration-500 ease-in-out flex flex-col items-center justify-center ${
          isTransitioning ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex flex-col items-center gap-3 font-mono text-white text-[10px] sm:text-xs uppercase tracking-widest animate-pulse">
          <span className="w-3 h-3 border-2 border-white bg-white animate-spin" />
          <span>INITIALIZING PAYSENTINEL AI PLATFORM...</span>
        </div>
      </div>
    </div>
  );
};

export default HeroPage;
