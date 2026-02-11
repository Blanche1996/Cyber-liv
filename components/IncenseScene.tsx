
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
      setTimeout(onFinish, 2000);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-[70vh] w-full p-4 select-none">
      <div className="text-center mb-12">
        <h2 className="text-xl mb-3 font-bold" style={{ color: buddha.color }}>许个愿吧 ✨</h2>
        <p className="text-sm opacity-60">
          {isFinishing ? '愿望已收到，正在准备惊喜...' : '点亮三根仙女棒，心诚则灵 ~'}
        </p>
      </div>

      <div className="relative w-full flex items-end justify-center gap-12 h-60">
        {/* Pot */}
        <div className="absolute bottom-[-10px] w-64 h-24 bg-white/80 rounded-t-[50px] border-4 border-[#FFB7B2] shadow-sm z-0">
          <div className="absolute inset-0 flex items-center justify-center text-[10px] opacity-20 font-bold uppercase tracking-widest">
            Sweet_Wishes
          </div>
        </div>

        {/* 3 Fairy Sticks */}
        {litSticks.map((isLit, i) => (
          <div 
            key={i}
            onClick={() => handleStickClick(i)}
            className={`relative w-3 h-44 cursor-pointer transition-all duration-700 rounded-full ${isLit ? 'bg-[#FFDAC1]' : 'bg-neutral-200'}`}
            style={{ marginBottom: '20px' }}
          >
            {/* Star Top */}
            <div className={`absolute top-[-20px] left-1/2 -translate-x-1/2 text-2xl transition-all duration-500 ${isLit ? 'scale-125 rotate-12 opacity-100' : 'scale-75 opacity-30 grayscale'}`}>
              ⭐
            </div>
            
            {/* Floating Hearts Animation */}
            {isLit && (
              <div className="absolute top-[-60px] left-1/2 -translate-x-1/2">
                <div className="heart-float">❤️</div>
                <div className="heart-float" style={{ animationDelay: '0.6s' }}>✨</div>
                <div className="heart-float" style={{ animationDelay: '1.2s' }}>💖</div>
              </div>
            )}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes heart-rise {
          0% { transform: translateY(0) scale(0.5) rotate(0); opacity: 0; }
          20% { opacity: 1; }
          100% { transform: translateY(-120px) scale(2) rotate(20deg); opacity: 0; }
        }
        .heart-float {
          position: absolute;
          font-size: 24px;
          animation: heart-rise 2.5s infinite ease-out;
          pointer-events: none;
        }
      `}</style>
    </div>
  );
};

export default IncenseScene;
