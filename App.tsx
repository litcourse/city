import React, { useState, useEffect } from 'react';
import { CORE_VALUES, getRandomItems } from './data';
import { GameItem, CategoryLevel, CategoryName, BuildingState } from './types';
import { Button } from './components/Button';
import { GameCard } from './components/GameCard';
import { CityView } from './components/CityView';
import { Fireworks } from './components/Fireworks';
import { ArrowRight, RotateCcw, CheckCircle, BrainCircuit, Building2, Trophy } from 'lucide-react';

type GamePhase = 'intro' | 'playing' | 'completed';
type Step = 'select_level' | 'select_value' | 'explanation';

const App: React.FC = () => {
  const [phase, setPhase] = useState<GamePhase>('intro');
  const [questions, setQuestions] = useState<GameItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Gameplay State
  const [step, setStep] = useState<Step>('select_level');
  const [buildingLevels, setBuildingLevels] = useState<BuildingState>({});
  const [score, setScore] = useState(0);
  
  // Selection State
  const [selectedLevel, setSelectedLevel] = useState<CategoryLevel | null>(null);
  const [wrongSelection, setWrongSelection] = useState<string | null>(null);

  const startNewGame = () => {
    const newQuestions = getRandomItems(12); 
    setQuestions(newQuestions);
    setCurrentIndex(0);
    setBuildingLevels({});
    setScore(0);
    setStep('select_level');
    setSelectedLevel(null);
    setWrongSelection(null);
    setPhase('playing');
  };

  const currentQ = questions[currentIndex];

  const handleLevelSelect = (level: CategoryLevel) => {
    if (level === currentQ.level) {
      setSelectedLevel(level);
      setStep('select_value');
      setWrongSelection(null);
    } else {
      setWrongSelection(level);
      setTimeout(() => setWrongSelection(null), 500); 
    }
  };

  const handleValueSelect = (valId: string) => {
    if (valId === currentQ.valueId) {
      setScore(s => s + 100);
      setBuildingLevels(prev => ({
        ...prev,
        [valId]: Math.min((prev[valId] || 0) + 1, 4) // Max level 4
      }));
      setStep('explanation');
      setWrongSelection(null);
    } else {
      setWrongSelection(valId);
      setTimeout(() => setWrongSelection(null), 500);
    }
  };

  const nextQuestion = () => {
    if (currentIndex >= questions.length - 1) {
      setPhase('completed');
    } else {
      setCurrentIndex(c => c + 1);
      setStep('select_level');
      setSelectedLevel(null);
    }
  };

  const displayedCoreValues = selectedLevel 
    ? CORE_VALUES.filter(v => v.level === selectedLevel)
    : [];

  // --- RENDER ---

  return (
    <div className="relative w-full h-screen bg-slate-950 overflow-hidden flex flex-col">
      
      {/* --- LAYER 1: The 3D City (Always Visible) --- */}
      {/* In intro/completed, it takes center stage. In playing, it sits behind/below. */}
      <div className={`absolute inset-0 transition-all duration-1000 ease-in-out z-0 flex items-center justify-center
        ${phase === 'playing' ? 'opacity-40 scale-90 translate-y-10' : 'opacity-100 scale-100'}
        ${phase === 'completed' ? 'translate-y-[-10%]' : ''} 
      `}>
        <CityView buildingLevels={buildingLevels} isCompleted={phase === 'completed'} />
      </div>

      {/* --- LAYER 2: Game UI Overlay --- */}
      
      {/* HEADER */}
      {phase !== 'intro' && (
        <div className="relative z-10 px-6 py-4 flex justify-between items-center bg-gradient-to-b from-slate-950/80 to-transparent backdrop-blur-sm">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">工程进度</span>
            <span className="text-white font-mono font-bold">{currentIndex + (phase === 'completed' ? 1 : 1)} / {questions.length}</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">建设积分</span>
            <span className="text-blue-400 font-mono font-bold text-xl">{score}</span>
          </div>
        </div>
      )}

      {/* INTRO SCREEN */}
      {phase === 'intro' && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950/60 backdrop-blur-[2px]">
          <div className="max-w-md w-full text-center space-y-8 p-6">
            <div className="animate-float">
               <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400 mb-2 drop-shadow-lg">
                 核心构建者
               </h1>
               <h2 className="text-xl text-slate-300 font-serif-sc tracking-widest">CIVITAS · 文明之城</h2>
            </div>
            
            <p className="text-slate-400">
              扮演城市架构师，解析政策蓝图，<br/>
              构建属于你的现代化文明都市。
            </p>

            <Button onClick={startNewGame} className="w-full text-lg py-4 bg-gradient-to-r from-blue-600 to-teal-600 shadow-[0_0_30px_rgba(37,99,235,0.5)] border-none hover:scale-105 transition-transform">
               启动建设引擎
            </Button>
          </div>
        </div>
      )}

      {/* PLAYING SCREEN - CARD & CONTROLS */}
      {phase === 'playing' && (
        <div className="relative z-10 flex-1 flex flex-col items-center justify-start pt-4 px-4 gap-6 pointer-events-none">
          
          {/* Blueprint Card (Top) - Pointer events auto enabled on children */}
          <div className="w-full pointer-events-auto">
             <GameCard description={currentQ.description} isExiting={false} />
          </div>

          {/* Controls Container (Bottom) */}
          <div className="w-full max-w-lg mt-auto mb-8 pointer-events-auto bg-slate-950/80 backdrop-blur-md rounded-2xl p-4 border border-slate-800 shadow-2xl">
            
            <div className="text-center mb-4">
               {step === 'select_level' && (
                 <p className="text-slate-400 text-sm">任务：选择<span className="text-white font-bold">所属层面</span>确立地基</p>
               )}
               {step === 'select_value' && (
                 <p className="text-slate-400 text-sm">任务：选择<span className="text-white font-bold">核心关键词</span>建设支柱</p>
               )}
            </div>

            {/* Level Select */}
            {step === 'select_level' && (
              <div className="grid grid-cols-3 gap-3">
                {(['National', 'Social', 'Individual'] as CategoryLevel[]).map(level => (
                  <button
                    key={level}
                    onClick={() => handleLevelSelect(level)}
                    className={`
                      h-14 rounded-lg font-bold text-sm md:text-base transition-all duration-200
                      ${wrongSelection === level 
                        ? 'bg-red-600 text-white animate-shake' 
                        : 'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 hover:border-blue-500 hover:text-white'
                      }
                    `}
                  >
                    {CategoryName[level]}
                  </button>
                ))}
              </div>
            )}

            {/* Value Select */}
            {step === 'select_value' && (
              <div className="grid grid-cols-2 gap-3 animate-slide-up">
                {displayedCoreValues.map(val => (
                  <button
                    key={val.id}
                    onClick={() => handleValueSelect(val.id)}
                    className={`
                      h-16 rounded-lg font-bold text-base md:text-lg transition-all duration-200
                      flex items-center justify-center
                      ${wrongSelection === val.id
                        ? 'bg-red-600 text-white animate-shake'
                        : 'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-teal-600 hover:text-white hover:border-teal-400'
                      }
                    `}
                  >
                    {val.name}
                  </button>
                ))}
                <button 
                  onClick={() => { setStep('select_level'); setSelectedLevel(null); }}
                  className="col-span-2 text-slate-500 text-xs py-2 hover:text-slate-300"
                >
                  ← 重新分析地基
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* EXPLANATION MODAL (Popup) */}
      {phase === 'playing' && step === 'explanation' && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-teal-500 rounded-xl p-6 max-w-md w-full shadow-2xl animate-slide-up">
            <div className="flex items-center gap-3 mb-4 text-teal-400">
              <CheckCircle size={24} />
              <h2 className="text-xl font-bold">建设成功</h2>
            </div>
            <p className="text-slate-200 font-serif-sc leading-relaxed mb-4 text-lg">
              {currentQ.explanation}
            </p>
            {currentQ.source && (
               <p className="text-right text-xs text-slate-500 mb-6 italic">—— {currentQ.source}</p>
            )}
            <Button onClick={nextQuestion} fullWidth className="bg-teal-600 hover:bg-teal-500 border-none">
              下一项工程 <ArrowRight className="ml-2" size={16} />
            </Button>
          </div>
        </div>
      )}

      {/* COMPLETED SCREEN (Overlay at bottom, City Visible) */}
      {phase === 'completed' && (
        <>
          <Fireworks />
          <div className="absolute bottom-0 left-0 right-0 z-30 p-6 bg-gradient-to-t from-slate-950 via-slate-950/95 to-transparent pt-20">
             <div className="max-w-2xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
               <div>
                  <h2 className="text-3xl font-bold text-white mb-2 flex items-center justify-center md:justify-start gap-3">
                    <Trophy className="text-yellow-400" /> 卓越成就
                  </h2>
                  <p className="text-slate-400">
                    您已成功构建了一座社会主义核心价值观文明之城。<br/>
                    理论之光已点亮城市的每一个角落。
                  </p>
               </div>
               
               <div className="flex flex-col gap-3 w-full md:w-auto">
                 <div className="text-4xl font-black text-blue-400 text-center">{score} <span className="text-sm text-slate-600">PTS</span></div>
                 <Button onClick={startNewGame} variant="outline" className="w-full bg-slate-900/50 backdrop-blur hover:bg-slate-800">
                   <RotateCcw className="mr-2" size={18}/> 再次挑战
                 </Button>
               </div>
             </div>
          </div>
        </>
      )}

    </div>
  );
};

export default App;