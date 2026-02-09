
import React, { useState } from 'react';
import { BuddhaConfig } from '../types';

interface BirthdayInputProps {
  buddha: BuddhaConfig;
  onSubmit: (date: string) => void;
}

const BirthdayInput: React.FC<BirthdayInputProps> = ({ buddha, onSubmit }) => {
  const [date, setDate] = useState('1995-01-01');

  return (
    <div className="flex flex-col items-center justify-center h-[70vh] w-full p-8">
      <div className="text-center mb-12">
        <h2 className="text-[12px] mb-4" style={{ color: buddha.color }}>元神降临</h2>
        <p className="text-[8px] opacity-70 leading-relaxed">请输入您的公历出生日期<br/>以开启真实的八字算力支持</p>
      </div>

      <div className="w-full max-w-xs space-y-8">
        <input 
          type="date" 
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full bg-black border-2 border-white p-4 text-white text-[10px] focus:outline-none focus:border-yellow-400 transition-colors"
        />

        <button 
          onClick={() => onSubmit(date)}
          className="w-full py-4 pixel-border border-white hover:bg-white hover:text-black transition-colors text-[10px]"
        >
          查看赛博元神
        </button>
      </div>
      
      <div className="mt-12 text-[7px] opacity-30 tracking-widest">
        POWERED BY BAZI_ENGINE_v2.0
      </div>
    </div>
  );
};

export default BirthdayInput;
