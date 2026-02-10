
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { audioService } from '../services/audioService';

interface RhythmGameProps {
  target: number;
  onWin: () => void;
  buddhaColor: string;
}

const RhythmGame: React.FC<RhythmGameProps> = ({ target, onWin, buddhaColor }) => {
  const [hits, setHits] = useState(0);
  const [message, setMessage] = useState('开始静心...');
  const [isHitting, setIsHitting] = useState(false);
  const [cursorPos, setCursorPos] = useState(0);
  
  const requestRef = useRef<number>(null);
  const directionRef = useRef<number>(1);
  const startTimeRef = useRef<number>(null);

  const speed = 0.35; // Slightly faster for responsiveness

  const animate = useCallback((time: number) => {
    if (startTimeRef.current === null) startTimeRef.current = time;
    
    setCursorPos(prev => {
      let next = prev + (directionRef.current * speed * 10);
      if (next >= 100) {
        next = 100;
        directionRef.current = -1;
      } else if (next <= 0) {
        next = 0;
        directionRef.current = 1;
      }
      return next;
    });

    requestRef.current = requestAnimationFrame(animate);
  }, [speed]);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [animate]);

  const handleHit = () => {
    if (cursorPos >= 35 && cursorPos <= 65) {
      const nextHits = hits + 1;
      setHits(nextHits);
      setMessage('功德 +1');
      audioService.playWoodenFish();
      setIsHitting(true);
      setTimeout(() => setIsHitting(false), 80);

      if (nextHits >= target) {
        onWin();
      }
    } else {
      setMessage('杂念丛生...');
      audioService.playError();
    }
  };

  return (
    <div className="flex flex-col items-center justify-between h-[65vh] w-full select-none" onClick={handleHit}>
      <div className="text-[10px] text-center mt-8">
        <p className="mb-4 tracking-widest uppercase opacity-40">Spirit_Sync_Protocol</p>
        <p className="text-[14px] font-bold font-serif" style={{ color: buddhaColor }}>累积功德: {hits} / {target}</p>
        <p className={`mt-6 h-4 transition-all duration-300 font-serif ${isHitting ? 'scale-125 text-yellow-400' : 'scale-100 opacity-60'}`}>{message}</p>
      </div>

      <div className="w-full px-12">
        <div className="h-8 w-full bg-[#1A1A1A] pixel-border border-white/20 relative flex items-center overflow-hidden">
          <div className="absolute left-[35%] right-[35%] h-full bg-yellow-400/20 border-x border-yellow-400/40 flex items-center justify-center">
            <div className="w-px h-full bg-yellow-400/30"></div>
          </div>
          <div 
            className="absolute w-2 h-full bg-red-500 shadow-[0_0_15px_red] z-10"
            style={{ left: `${cursorPos}%`, transform: 'translateX(-50%)' }}
          ></div>
        </div>
        <p className="text-[6px] text-center mt-3 opacity-30 tracking-widest">AIM FOR THE GOLDEN VOID</p>
      </div>

      <div className="mb-16 relative cursor-pointer active:scale-95 transition-transform duration-75">
        <div 
          className={`w-40 h-40 flex items-center justify-center transition-all duration-75 ${isHitting ? 'scale-90' : 'scale-100'}`}
        >
          {/* Wooden Fish SVG with Neon Gradient */}
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_10px_rgba(0,0,0,0.5)]">
            <defs>
              <linearGradient id="fishGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#4a1d1d', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: isHitting ? buddhaColor : '#2a0a0a', stopOpacity: 1 }} />
              </linearGradient>
            </defs>
            {/* Main Body */}
            <path 
              d="M20,50 Q20,20 50,20 Q80,20 80,50 Q80,80 50,80 Q20,80 20,50" 
              fill="url(#fishGrad)" 
              stroke={isHitting ? buddhaColor : "white"} 
              strokeWidth="2"
            />
            {/* Hollow Mouth */}
            <path 
              d="M50,70 L80,50" 
              fill="none" 
              stroke={isHitting ? buddhaColor : "white"} 
              strokeWidth="4" 
              strokeLinecap="round"
            />
            {/* Eye/Pattern */}
            <circle cx="35" cy="45" r="4" fill={isHitting ? 'white' : 'rgba(255,255,255,0.2)'} />
          </svg>
        </div>
        <div className={`text-[8px] text-center mt-4 transition-opacity ${isHitting ? 'opacity-0' : 'opacity-40'} font-serif`}>
          点击屏幕敲击木鱼
        </div>
      </div>
    </div>
  );
};

export default RhythmGame;
