
import React, { useState } from 'react';
import { BuddhaConfig } from '../types';

interface BirthdayInputProps {
  buddha: BuddhaConfig;
  onSubmit: (date: string) => void;
}

const BirthdayInput: React.FC<BirthdayInputProps> = ({ buddha, onSubmit }) => {
  const [date, setDate] = useState('1995-01-01');

  return (
    <div className="flex flex-col items-center justify-center w-full px-8">
      <div className="stationery-card corner-brackets py-12 px-8 flex flex-col justify-between">
        <div className="corner-brackets-inner h-full w-full flex flex-col items-center">
          <div className="text-center mb-12 animate-float">
            <h2 className="text-xl font-calligraphy tracking-[0.3em] opacity-80" style={{ color: buddha.color }}>命理墨缘</h2>
            <p className="mt-4 text-[10px] opacity-30 font-serif tracking-widest leading-relaxed uppercase">Chronicle of Fate</p>
          </div>

          <div className="w-full space-y-8 mt-4">
            <div className="relative">
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-transparent border-b border-black/10 py-3 text-center focus:outline-none focus:border-black/30 transition-colors font-serif text-sm tracking-widest"
              />
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-black/5 scale-x-0 transition-transform duration-500 origin-center"></div>
            </div>

            <button 
              onClick={() => onSubmit(date)}
              className="w-full py-4 mt-8 border border-black/5 tracking-[0.5em] text-sm opacity-60 hover:opacity-100 hover:bg-black/5 transition-all"
            >
              启程
            </button>
          </div>
          
          <div className="mt-16 text-[8px] opacity-10 tracking-[0.4em] uppercase font-serif italic">
            Zen Algorithmic Flow
          </div>
        </div>
      </div>
    </div>
  );
};

export default BirthdayInput;
