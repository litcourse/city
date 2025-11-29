import React from 'react';
import { ScrollText } from 'lucide-react';

interface GameCardProps {
  description: string;
  isExiting?: boolean;
}

export const GameCard: React.FC<GameCardProps> = ({ description, isExiting }) => {
  return (
    <div className={`
      relative w-full max-w-lg mx-auto bg-slate-900 border border-slate-600 rounded-xl p-1
      shadow-2xl transition-all duration-500
      ${isExiting ? 'opacity-0 scale-95 translate-y-10' : 'opacity-100 scale-100 translate-y-0'}
    `}>
      {/* Blueprint grid effect */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:20px_20px] rounded-xl pointer-events-none"></div>
      
      <div className="relative bg-slate-800/80 backdrop-blur rounded-lg p-8 flex flex-col items-center justify-center min-h-[200px] border border-slate-700">
        <div className="absolute -top-4 bg-slate-900 px-4 py-1 rounded-full border border-blue-500/50 flex items-center gap-2">
          <ScrollText size={16} className="text-blue-400" />
          <span className="text-xs font-bold tracking-widest text-blue-400 uppercase">待解析蓝图</span>
        </div>

        <h3 className="text-slate-400 text-sm mb-4 font-mono">CODE: {Math.random().toString(36).substring(7).toUpperCase()}</h3>
        
        <p className="text-2xl md:text-3xl font-serif-sc font-bold text-white text-center leading-relaxed drop-shadow-lg">
          {description}
        </p>

        {/* Decor */}
        <div className="absolute bottom-3 left-3 w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
        <div className="absolute bottom-3 right-3 w-2 h-2 bg-blue-500 rounded-full animate-pulse delay-75"></div>
        <div className="absolute top-3 left-3 w-2 h-2 border border-blue-500/30"></div>
        <div className="absolute top-3 right-3 w-2 h-2 border border-blue-500/30"></div>
      </div>
    </div>
  );
};