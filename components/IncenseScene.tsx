
import React, { useState } from 'react';
import { BuddhaConfig } from '../types';

interface IncenseSceneProps {
  buddha: BuddhaConfig;
  onFinish: () => void;
}

const IncenseScene: React.FC<IncenseSceneProps> = ({ buddha, onFinish }) => {
  const [litSticks, setLitSticks] = useState<boolean[]>([false, false, false]);
  const [isFinishing, setIsFinishing] = useState(false);

  const handleStickClick = (index: number) => {
    if (litSticks[index] || isFinishing) return;
    
    const next = [...litSticks];
    next[index] = true;
    setLitSticks(next);

    if (next.every(s => s)) {
      setIsFinishing(true);
      setTimeout(onFinish, 1500);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-[70vh] w-full p-4">
      <div className="text-center mb-12">
        <h2 className="text-[10px] mb-2" style={{ color: buddha.color }}>诚心上香 (3/3)</h2>
        <p className="text-[8px] opacity-50">{isFinishing ? '诚心已达，正在通灵...' : '点击每一根香，点燃您的愿望'}</p>
      </div>

      <div className="relative w-full flex items-end justify-center gap-8 h-48">
        {/* Incense Burner */}
        <div className="absolute bottom-[-20px] w-48 h-20 bg-[#2A2A2A] pixel-border border-white/50 z-0">
          <div className="absolute inset-0 flex items-center justify-center text-[8px] opacity-10">INCENSE_BURNER</div>
        </div>

        {/* 3 Sticks */}
        {litSticks.map((isLit, i) => (
          <div 
            key={i}
            onClick={() => handleStickClick(i)}
            className={`relative w-1.5 h-32 cursor-pointer transition-all duration-500 ${isLit ? 'bg-orange-600' : 'bg-gray-700'} ${!isLit && !isFinishing ? 'hover:scale-110' : ''}`}
            style={{ 
              boxShadow: isLit ? `0 -5px 15px ${buddha.color}` : 'none',
              marginBottom: '10px'
            }}
          >
            {/* Stick Top */}
            <div className={`absolute top-0 left-0 w-full h-2 ${isLit ? 'bg-red-400' : 'bg-gray-800'}`}></div>
            
            {/* Smoke Animation */}
            {isLit && (
              <div className="absolute top-[-40px] left-1/2 -translate-x-1/2 flex flex-col items-center">
                <div className="w-1 h-8 bg-white/20 blur-sm animate-smoke-slow"></div>
              </div>
            )}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes smoke-slow {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          50% { transform: translateY(-10px) scale(1.5); opacity: 0.5; }
          100% { transform: translateY(-20px) scale(2); opacity: 0; }
        }
        .animate-smoke-slow {
          animation: smoke-slow 2s infinite ease-out;
        }
      `}</style>
    </div>
  );
};

export default IncenseScene;
