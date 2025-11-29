import React from 'react';

export const Fireworks: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 50}%`,
            backgroundColor: ['#ef4444', '#3b82f6', '#10b981', '#fbbf24'][Math.floor(Math.random() * 4)],
            boxShadow: '0 0 20px currentColor',
            animation: `pulse-glow 1s ease-in-out infinite alternate ${Math.random()}s`
          }}
        >
          {/* Particle Explosion simulation via heavy box-shadow or multiple divs? Keeping it simple with glowing orbs for now */}
          <div className="absolute inset-0 animate-ping opacity-75"></div>
        </div>
      ))}
      {/* Light Beams */}
      <div className="absolute bottom-0 left-1/4 w-20 h-[150vh] bg-gradient-to-t from-blue-500/20 to-transparent rotate-12 transform origin-bottom animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-20 h-[150vh] bg-gradient-to-t from-red-500/20 to-transparent -rotate-12 transform origin-bottom animate-pulse delay-75"></div>
    </div>
  );
};