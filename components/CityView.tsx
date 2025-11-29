import React from 'react';
import { CORE_VALUES } from '../data';
import { BuildingState } from '../types';

interface CityViewProps {
  buildingLevels: BuildingState;
  isCompleted?: boolean;
}

export const CityView: React.FC<CityViewProps> = ({ buildingLevels, isCompleted }) => {
  // Define grid layout (4x3)
  // Rows: Individual (Front), Social (Middle), National (Back) for visual hierarchy
  const gridLayout = [
    { level: 'Individual', rows: 0 },
    { level: 'Social', rows: 1 },
    { level: 'National', rows: 2 },
  ];

  const getValuesForLevel = (lvl: string) => CORE_VALUES.filter(v => v.level === lvl);

  // Base size unit for CSS calculations
  const UNIT_SIZE = 60; 

  return (
    <div className={`scene-container w-full h-full flex items-center justify-center transition-all duration-1000 ${isCompleted ? 'scale-110 translate-y-10' : 'scale-100'}`}>
      
      {/* The Tilted Plane */}
      <div className="iso-plane relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]">
        
        {/* Base Platform */}
        <div className="absolute inset-0 bg-slate-800/80 border-4 border-slate-700 shadow-2xl rounded-lg transform translate-z-[-2px]">
          {/* Grid lines */}
          <div className="w-full h-full bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:25%_25%]"></div>
        </div>

        {/* Buildings Loop */}
        {gridLayout.map((rowInfo, rowIndex) => {
          const values = getValuesForLevel(rowInfo.level);
          
          return values.map((val, colIndex) => {
            const level = buildingLevels[val.id] || 0;
            
            // Calculate Position
            const left = colIndex * 25; // %
            const top = rowIndex * 33.33; // %
            
            // Height Multiplier (0 to 4) -> 0px to 120px
            // We use a CSS variable for the dynamic height animation
            const heightPx = Math.max(10, level * 40); 
            
            // Colors
            let colorHex = '#334155'; // Slate 700
            let shadowColor = 'rgba(0,0,0,0)';
            
            if (level > 0) {
              if (val.level === 'National') { colorHex = '#dc2626'; shadowColor = 'rgba(220, 38, 38, 0.8)'; } // Red
              if (val.level === 'Social') { colorHex = '#2563eb'; shadowColor = 'rgba(37, 99, 235, 0.8)'; } // Blue
              if (val.level === 'Individual') { colorHex = '#059669'; shadowColor = 'rgba(5, 150, 105, 0.8)'; } // Green
            }

            return (
              <div 
                key={val.id}
                className="absolute transition-all duration-500"
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  width: '20%',
                  height: '25%',
                  padding: '2%', // Spacing
                  zIndex: (rowIndex * 10) + colIndex // Render order for correct occlusion
                }}
              >
                {/* 3D CUBE CONSTRUCT */}
                <div 
                  className="cube-wrap w-full h-full"
                  style={{ color: colorHex } as React.CSSProperties}
                >
                  <div className="cube" style={{ '--height': `${heightPx}px`, '--size': '60px' } as React.CSSProperties}>
                    
                    {/* Top Face (Roof) */}
                    <div className="cube-face face-top flex items-center justify-center border border-white/10">
                       {level >= 3 && <div className="w-2 h-2 rounded-full bg-white animate-pulse shadow-[0_0_10px_white]"></div>}
                    </div>
                    
                    {/* Front Face */}
                    <div className="cube-face face-front border-l border-r border-b border-white/10 windows relative overflow-hidden">
                       <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    </div>
                    
                    {/* Right Face */}
                    <div className="cube-face face-right border-r border-b border-white/10 windows relative overflow-hidden">
                       <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    </div>

                    {/* Label (Floating above) */}
                    <div 
                      className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] md:text-xs font-bold text-white bg-slate-900/80 px-2 py-0.5 rounded opacity-0 transition-opacity duration-300"
                      style={{ 
                        opacity: level > 0 ? 1 : 0.3,
                        transform: `translateZ(${heightPx + 20}px) rotateX(-90deg)`, // Counter-rotate to face somewhat up? No, billboard it.
                        // Actually in isometric pure CSS, billboarding is tricky. Let's just put it high up.
                        top: `-${heightPx + 10}px`
                      }}
                    >
                      {val.name}
                    </div>

                    {/* Floor Glow */}
                    {level > 0 && (
                      <div 
                        className="absolute bottom-0 left-0 w-full h-full blur-md opacity-50"
                        style={{ backgroundColor: colorHex, transform: 'translateZ(-1px) scale(1.5)' }}
                      ></div>
                    )}

                  </div>
                </div>
              </div>
            );
          });
        })}
      </div>
    </div>
  );
};