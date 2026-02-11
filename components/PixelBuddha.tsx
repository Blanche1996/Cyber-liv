
import React from 'react';
import { BuddhaConfig } from '../types';

interface PixelBuddhaProps {
  config: BuddhaConfig;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const PixelBuddha: React.FC<PixelBuddhaProps> = ({ config, size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-20 h-20 text-3xl',
    md: 'w-40 h-40 text-5xl',
    lg: 'w-56 h-56 text-7xl'
  };

  return (
    <div className={`relative flex items-center justify-center ${sizeClasses[size]} ${className}`}>
      {/* 意象晕染层 - 无固定边界 */}
      <div 
        className="absolute inset-0 opacity-40 blur-2xl scale-125 pointer-events-none"
        style={{ 
          background: `radial-gradient(circle at 40% 40%, ${config.color}, transparent 80%)`,
          filter: 'url(#watercolor)'
        }}
      ></div>

      {/* 中心符号 - 书法体 */}
      <div 
        className="relative font-calligraphy opacity-70 z-10 select-none animate-float tracking-tighter"
        style={{ color: '#2F3542' }}
      >
        {config.symbol}
      </div>

      {/* 墨渍细节 */}
      <div className="absolute inset-0 opacity-5 pointer-events-none mix-blend-multiply">
        <div className="absolute top-2 left-1/3 w-1 h-1 rounded-full bg-black"></div>
        <div className="absolute bottom-6 right-1/4 w-1.5 h-1.5 rounded-full bg-black"></div>
      </div>
    </div>
  );
};

export default PixelBuddha;
