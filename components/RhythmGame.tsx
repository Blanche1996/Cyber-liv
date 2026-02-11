
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { audioService } from '../services/audioService';

interface RhythmGameProps {
  target: number;
  onWin: () => void;
  buddhaColor: string;
}

const RhythmGame: React.FC<RhythmGameProps> = ({ target, onWin, buddhaColor }) => {
  const [hits, setHits] = useState(0);
  const [message, setMessage] = useState('徐徐而行，心无旁骛');
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const [isHitting, setIsHitting] = useState(false);
  const [cursorPos, setCursorPos] = useState(0);
  
  const requestRef = useRef<number>(null);
  const directionRef = useRef<number>(1);
  const startTimeRef = useRef<number>(null);
  const rippleIdRef = useRef(0);

  const speed = 0.2; 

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

  const handleHit = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (cursorPos >= 38 && cursorPos <= 62) {
      const nextHits = hits + 1;
      setHits(nextHits);
      setMessage('墨染功德，善哉善哉');
      audioService.playWoodenFish();
      setIsHitting(true);
      
      const newRipple = { id: rippleIdRef.current++, x, y };
      setRipples(prev => [...prev, newRipple]);
      setTimeout(() => {
        setRipples(prev => prev.filter(r => r.id !== newRipple.id));
      }, 1000);

      setTimeout(() => setIsHitting(false), 200);

      if (nextHits >= target) {
        onWin();
      }
    } else {
      setMessage('意马心猿，重拾本心');
      audioService.playError();
    }
  };

  return (
    <div className="flex flex-col items-center justify-between h-[70vh] w-full select-none p-4 relative" onClick={handleHit}>
      {/* Ripples layer */}
      <div className="absolute inset-0 pointer-events-none">
        {ripples.map(r => (
          <div 
            key={r.id}
            className="absolute rounded-full border border-black/10 animate-ripple"
            style={{ 
              left: r.x, 
              top: r.y, 
              backgroundColor: buddhaColor + '22',
              width: '10px',
              height: '10px',
              transform: 'translate(-50%, -50%)'
            }}
          />
        ))}
      </div>

      <div className="text-center mt-12 animate-float">
        <p className="text-2xl font-calligraphy mb-2" style={{ color: buddhaColor }}>墨缘: {hits} / {target}</p>
        <p className={`mt-4 text-sm font-serif transition-all duration-700 italic tracking-widest ${isHitting ? 'opacity-100 scale-110' : 'opacity-40 scale-100'}`}>{message}</p>
      </div>

      <div className="w-full max-w-sm px-12">
        <div className="h-2 w-full bg-black/5 rounded-full relative flex items-center">
          <div className="absolute left-[38%] right-[38%] h-4 bg-black/5 rounded-full"></div>
          <div 
            className="absolute w-4 h-4 bg-[#2F3542] rounded-full blend-ink shadow-sm z-10 transition-transform"
            style={{ left: `${cursorPos}%`, transform: 'translateX(-50%)', filter: 'url(#watercolor)' }}
          ></div>
        </div>
      </div>

      <div className="mb-24 relative cursor-pointer active:scale-95 transition-transform duration-300">
        <div className={`w-40 h-40 flex items-center justify-center animate-float ${isHitting ? 'scale-90' : 'scale-100'}`}>
          <svg viewBox="0 0 200 200" className="w-full h-full blend-ink" style={{ filter: 'url(#watercolor)' }}>
            <defs>
              <linearGradient id="warmWood" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F5DEB3" />
                <stop offset="100%" stopColor="#D2B48C" />
              </linearGradient>
            </defs>
            <path 
              d="M100,175 C165,175 195,135 195,95 C195,45 145,15 100,15 C55,15 5,45 5,95 C5,135 35,175 100,175" 
              fill="url(#warmWood)"
              opacity="0.8"
            />
            <path d="M75,90 Q85,80 95,90 M115,90 Q125,80 135,90" stroke="#8B4513" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.4"/>
          </svg>
        </div>
      </div>

      <style>{`
        @keyframes ripple {
          0% { transform: translate(-50%, -50%) scale(0); opacity: 0.8; }
          100% { transform: translate(-50%, -50%) scale(15); opacity: 0; }
        }
        .animate-ripple {
          animation: ripple 1.2s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default RhythmGame;
