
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
      <div className={`absolute inset-0 pixel-border ${config.glowClass} opacity-50`}></div>
      <img 
        src={customUrl || config.image} 
        alt={config.name} 
        className="w-4/5 h-4/5 pixel-art object-cover grayscale brightness-125 contrast-125"
        style={{ filter: `sepia(1) saturate(5) hue-rotate(${getHueRotate(config.color)})` }}
      />
    </div>
  );
};

// Simple utility to calculate hue rotate based on target hex (rough estimation)
function getHueRotate(hex: string): string {
  if (hex === '#FF00FF') return '250deg';
  if (hex === '#FFD700') return '10deg';
  if (hex === '#00FFFF') return '150deg';
  if (hex === '#00FF00') return '60deg';
  return '0deg';
}

export default PixelBuddha;
