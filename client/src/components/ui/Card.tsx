import React from 'react';

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  onClick?: () => void;
  bg?: 'white' | 'yellow' | 'pink' | 'cyan' | 'slate';
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  hoverEffect = true, 
  onClick,
  bg = 'white'
}) => {
  const bgStyles = {
    white: 'bg-white text-black',
    yellow: 'bg-hero-yellow text-black',
    pink: 'bg-hero-pink text-black',
    cyan: 'bg-cyan-300 text-black',
    slate: 'bg-slate-100 text-black'
  };

  return (
    <div
      onClick={onClick}
      className={`editorial-card rounded-2xl p-6 border-2 border-black ${bgStyles[bg]} ${hoverEffect ? 'hover:-translate-y-1 hover:shadow-neo-lg' : ''} ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
