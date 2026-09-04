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
    white: 'bg-[var(--bg-card)] text-[var(--text-main)]',
    yellow: 'bg-hero-yellow text-black',
    pink: 'bg-hero-pink text-black',
    cyan: 'bg-accent-cyan text-black',
    slate: 'bg-[var(--bg-card-secondary)] text-[var(--text-main)]'
  };

  return (
    <div
      onClick={onClick}
      className={`editorial-card rounded-2xl p-6 border-2 border-[var(--border-main)] ${bgStyles[bg]} ${hoverEffect ? 'hover:-translate-y-1 hover:shadow-neo-lg' : ''} ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
