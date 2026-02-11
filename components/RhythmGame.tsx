
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { audioService } from '../services/audioService';

interface RhythmGameProps {
  target: number;
  onWin: () => void;
  buddhaColor: string;
}

const RhythmGame: React.FC<RhythmGameProps> = ({ target, onWin, buddhaColor }) => {
  const [hits, setHits] = useState(0);
  const [message, setMessage] = useState('深呼吸，点一点 ~');
  const [isHitting, setIsHitting] = useState(false);
  const [cursorPos, setCursorPos] = useState(0);
  
  const requestRef = useRef<number>(null);
  const directionRef = useRef<number>(1);
  const startTimeRef = useRef<number>(null);

  const speed = 0.25; 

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
      setMessage('好棒哦！功德 +1');
      audioService.playWoodenFish();
      setIsHitting(true);
      setTimeout(() => setIsHitting(false), 300);

      if (nextHits >= target) {
        onWin();
      }
    } else {
      setMessage('走神啦，再来一次 ~');
      audioService.playError();
    }
  };

  return (
    <div className="flex flex-col items-center justify-between h-[65vh] w-full select-none p-4" onClick={handleHit}>
      <div className="text-center mt-8">
        <p className="text-[10px] mb-2 uppercase opacity-40 tracking-widest">Healing_Rhythm</p>
        <p className="text-lg font-bold" style={{ color: buddhaColor }}>收集幸运: {hits} / {target}</p>
        <p className={`mt-4 text-sm transition-all duration-300 ${isHitting ? 'scale-110 text-pink-400' : 'scale-100 opacity-60'}`}>{message}</p>
      </div>

      <div className="w-full max-w-sm px-8">
        <div className="h-10 w-full bg-white border-4 border-[#FFB7B2] rounded-full relative flex items-center overflow-hidden shadow-sm">
          <div className="absolute left-[35%] right-[35%] h-full bg-[#B5EAD7]/40 flex items-center justify-center">
            <div className="w-1 h-full bg-[#B5EAD7]"></div>
          </div>
          <div 
            className="absolute w-4 h-full bg-[#FF9AA2] rounded-full shadow-lg z-10 transition-transform"
            style={{ left: `${cursorPos}%`, transform: 'translateX(-50%)' }}
          ></div>
        </div>
      </div>

      <div className="mb-12 relative cursor-pointer active:scale-95 transition-transform duration-150">
        <div 
          className={`w-44 h-44 flex items-center justify-center ${isHitting ? 'animate-jelly' : ''}`}
        >
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl">
            <path 
              d="M100,180 C160,180 190,140 190,90 C190,40 150,10 100,10 C50,10 10,40 10,90 C10,110 30,150 40,160" 
              fill={isHitting ? "#FFB7B2" : "#FFDAC1"} 
              stroke="#FF9AA2" 
              strokeWidth="8" 
              strokeLinecap="round"
              className="transition-colors duration-200"
            />
            {/* Eyes ( > w < ) style */}
            <path d="M65,85 Q75,65 85,85" fill="none" stroke="#6B6B6B" strokeWidth="6" strokeLinecap="round"/>
            <path d="M115,85 Q125,65 135,85" fill="none" stroke="#6B6B6B" strokeWidth="6" strokeLinecap="round"/>
            {/* Mouth */}
            <circle cx="100" cy="115" r="10" fill="#FF9AA2" />
          </svg>
        </div>
        <div className={`text-[12px] text-center mt-6 transition-opacity font-bold ${isHitting ? 'opacity-0' : 'opacity-40'}`}>
          点点小团子
        </div>
      </div>
    </div>
  );
};

export default RhythmGame;
