
import React from 'react';
import { BuddhaConfig } from '../types';

interface PixelBuddhaProps {
  config: BuddhaConfig;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  customUrl?: string;
}

const PixelBuddha: React.FC<PixelBuddhaProps> = ({ config, size = 'md', className = '', customUrl }) => {
  const sizeClasses = {
    sm: 'w-24 h-24',
    md: 'w-48 h-48',
    lg: 'w-64 h-64'
  };

  return (
    <div className={`relative flex items-center justify-center ${sizeClasses[size]} ${className}`}>
      <div className={`absolute inset-0 rounded-full blur-3xl opacity-30 transition-colors duration-1000`} style={{ backgroundColor: config.color }}></div>
      <img 
        src={customUrl || config.image} 
        alt={config.name} 
        className="w-full h-full object-cover soft-img shadow-inner"
        style={{ border: `6px solid white` }}
      />
    </div>
  );
};

export default PixelBuddha;
