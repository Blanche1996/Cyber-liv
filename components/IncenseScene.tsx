
import React, { useState, useEffect, useRef } from 'react';
import { BuddhaConfig } from '../types';

interface Particle {
  id: number;
  x: number;
  color: string;
}

interface IncenseSceneProps {
  buddha: BuddhaConfig;
  onFinish: () => void;
}

const IncenseScene: React.FC<IncenseSceneProps> = ({ buddha, onFinish }) => {
  const [litSticks, setLitSticks] = useState<boolean[]>([false, false, false]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isFinishing, setIsFinishing] = useState(false);
  // Fixed: Added missing useRef import
  const particleIdRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      litSticks.forEach((lit, idx) => {
        if (lit) {
          const newParticle = {
            id: particleIdRef.current++,
            x: (idx - 1) * 60 + (Math.random() * 10 - 5), // Spread around the sticks
            color: buddha.color
          };
          setParticles(prev => [...prev.slice(-20), newParticle]);
        }
      });
    }, 200);

    return () => clearInterval(interval);
  }, [litSticks, buddha.color]);

  const handleStickClick = (index: number) => {
    if (litSticks[index] || isFinishing) return;
    
    const next = [...litSticks];
    next[index] = true;
    setLitSticks(next);

    if (next.every(s => s)) {
      setIsFinishing(true);
      setTimeout(onFinish, 2500);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-[70vh] w-full p-4 select-none relative">
      <div className="text-center mb-16 animate-float">
        <h2 className="text-2xl mb-4 font-bold tracking-widest" style={{ color: buddha.color }}>虔诚焚香</h2>
        <p className="text-xs opacity-40 italic">
          {isFinishing ? '心愿已寄，静待墨落...' : '点亮三枝心香，愿清芬入梦 ~'}
        </p>
      </div>

      <div className="relative w-full flex items-end justify-center h-64">
        {/* Particles Layer */}
        <div className="absolute top-0 w-full h-full flex justify-center pointer-events-none">
          {particles.map(p => (
            <div 
              key={p.id}
              className="particle"
              style={{ 
                left: `calc(50% + ${p.x}px)`,
                backgroundColor: p.color,
                width: '8px',
                height: '8px',
                opacity: 0.6
              }}
            />
          ))}
        </div>

        {/* Incense Burner - Watercolor style */}
        <div className="absolute bottom-[-10px] w-48 h-20 organic-blob bg-white/40 border-2 border-[#D2B48C]/30 backdrop-blur-sm z-0">
          <div className="absolute inset-0 flex items-center justify-center text-[10px] opacity-10 font-bold uppercase tracking-[0.5em]">
            Zen_Vessel
          </div>
        </div>

        {/* 3 Sticks */}
        <div className="flex gap-14 z-10 mb-6">
          {litSticks.map((isLit, i) => (
            <div 
              key={i}
              onClick={() => handleStickClick(i)}
              className={`relative w-1.5 h-48 cursor-pointer transition-all duration-1000 organic-blob ${isLit ? 'bg-[#8B4513] shadow-[0_-5px_15px_rgba(255,255,255,0.8)]' : 'bg-neutral-300'}`}
            >
              {/* Glowing tip */}
              {isLit && (
                <div className="absolute top-0 left-0 w-full h-2 bg-orange-400 rounded-full animate-pulse shadow-[0_0_10px_orange]"></div>
              )}
              {/* Little Flower at top when lit */}
              <div className={`absolute top-[-15px] left-1/2 -translate-x-1/2 text-lg transition-all duration-700 ${isLit ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}>
                🌸
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IncenseScene;
