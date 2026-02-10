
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
      setTimeout(onFinish, 1800);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-[70vh] w-full p-4 select-none">
      <div className="text-center mb-12">
        <h2 className="text-[12px] mb-3 font-serif" style={{ color: buddha.color }}>诚心上香 (3/3)</h2>
        <p className="text-[9px] opacity-60 font-serif leading-relaxed">
          {isFinishing ? '诚心已达，正在感应元神...' : '点击香台，点燃心中的良善'}
        </p>
      </div>

      <div className="relative w-full flex items-end justify-center gap-10 h-52">
        {/* Incense Burner */}
        <div className="absolute bottom-[-10px] w-56 h-24 bg-[#1a1a1a] pixel-border border-white/30 z-0 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center text-[7px] opacity-5 tracking-[10px] uppercase">
            Metaphysical_Sync
          </div>
          <div className="absolute top-0 left-0 w-full h-1 bg-white/5"></div>
        </div>

        {/* 3 Sticks */}
        {litSticks.map((isLit, i) => (
          <div 
            key={i}
            onClick={() => handleStickClick(i)}
            className={`relative w-2 h-36 cursor-pointer transition-all duration-700 ${isLit ? 'bg-orange-700 shadow-[0_-5px_20px_rgba(255,100,0,0.5)]' : 'bg-neutral-800'}`}
            style={{ marginBottom: '15px' }}
          >
            {/* Stick Glow Top */}
            <div className={`absolute top-0 left-0 w-full h-1.5 transition-colors duration-300 ${isLit ? 'bg-red-400' : 'bg-black/50'}`}></div>
            
            {/* Enhanced Smoke Animation */}
            {isLit && (
              <div className="absolute top-[-30px] left-1/2 -translate-x-1/2">
                <div className="smoke active"></div>
                <div className="smoke active" style={{ animationDelay: '0.8s', left: '2px' }}></div>
              </div>
            )}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes smoke-rise {
          0% { opacity: 0; transform: translateY(0) scale(0.8); filter: blur(2px); }
          30% { opacity: 0.4; transform: translateY(-30px) scale(1.5); filter: blur(4px); }
          60% { opacity: 0.2; transform: translateY(-60px) scale(2.5); filter: blur(8px); }
          100% { opacity: 0; transform: translateY(-90px) scale(3.5); filter: blur(12px); }
        }
        .smoke.active {
          position: absolute;
          width: 8px;
          height: 20px;
          background: radial-gradient(circle, #55ffaa, transparent); /* 赛博青烟 */
          border-radius: 50%;
          animation: smoke-rise 3s infinite ease-out;
          pointer-events: none;
        }
      `}</style>
    </div>
  );
};

export default IncenseScene;
