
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

  const speed = 0.3; // Speed constant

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
  }, []);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [animate]);

  const handleHit = () => {
    // Hit zone is between 35% and 65%
    if (cursorPos >= 35 && cursorPos <= 65) {
      const nextHits = hits + 1;
      setHits(nextHits);
      setMessage('功德 +1');
      audioService.playWoodenFish();
      setIsHitting(true);
      setTimeout(() => setIsHitting(false), 100);

      if (nextHits >= target) {
        onWin();
      }
    } else {
      setMessage('杂念丛生...');
      audioService.playError();
    }
  };

  return (
    <div className="flex flex-col items-center justify-between h-[65vh] w-full" onClick={handleHit}>
      <div className="text-[10px] text-center mt-8">
        <p className="mb-4 tracking-widest uppercase opacity-40">Spirit_Sync_Protocol</p>
        <p className="text-[12px] font-bold" style={{ color: buddhaColor }}>功德盈满: {hits} / {target}</p>
        <p className={`mt-6 transition-all duration-300 ${isHitting ? 'scale-125 font-bold' : 'scale-100 opacity-60'}`}>{message}</p>
      </div>

      <div className="w-full px-12">
        <div className="h-8 w-full bg-[#1A1A1A] pixel-border border-white/20 relative flex items-center overflow-hidden">
          {/* Central Hit Area */}
          <div className="absolute left-[35%] right-[35%] h-full bg-yellow-400/30 border-x border-yellow-400/50 flex items-center justify-center">
            <div className="w-0.5 h-full bg-yellow-400/50"></div>
          </div>
          {/* Moving Cursor */}
          <div 
            className="absolute w-2 h-full bg-red-500 shadow-[0_0_10px_red] z-10"
            style={{ left: `${cursorPos}%`, transform: 'translateX(-50%)' }}
          ></div>
        </div>
        <p className="text-[6px] text-center mt-2 opacity-30">AIM FOR THE GOLDEN VOID</p>
      </div>

      <div className="mb-16 relative">
        <div 
          className={`w-36 h-36 bg-[#2A2A2A] rounded-full pixel-border flex items-center justify-center transition-all duration-75 ${isHitting ? 'scale-90 border-yellow-400 bg-[#333]' : 'scale-100 border-white'}`}
          style={{ boxShadow: isHitting ? `0 0 30px ${buddhaColor}` : 'none' }}
        >
          <div className="w-24 h-5 bg-black/40 rounded-full rotate-45 mb-4 border-b border-white/10"></div>
        </div>
        <div className="text-[8px] text-center mt-6 animate-pulse opacity-50 tracking-tighter">TOUCH TO COMMUNE</div>
      </div>
    </div>
  );
};

export default RhythmGame;
