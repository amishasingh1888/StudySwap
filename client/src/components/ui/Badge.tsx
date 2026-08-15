import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'yellow' | 'pink' | 'cyan' | 'black' | 'white' | 'emerald' | 'amber' | 'slate' | 'brand';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'yellow',
  size = 'sm',
  icon,
  className = ''
}) => {
  const sizeStyles = {
    sm: 'px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider gap-1',
    md: 'px-3 py-1 text-xs font-extrabold uppercase tracking-wider gap-1.5'
  };

  const variantStyles = {
    yellow: 'bg-hero-yellow text-black border-2 border-black',
    brand: 'bg-hero-yellow text-black border-2 border-black',
    pink: 'bg-hero-pink text-black border-2 border-black',
    cyan: 'bg-cyan-300 text-black border-2 border-black',
    black: 'bg-black text-white border-2 border-black',
    white: 'bg-white text-black border-2 border-black',
    slate: 'bg-white text-black border-2 border-black',
    emerald: 'bg-emerald-300 text-black border-2 border-black',
    amber: 'bg-amber-300 text-black border-2 border-black'
  };

  return (
    <span className={`inline-flex items-center rounded-lg ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}>
      {icon}
      <span>{children}</span>
    </span>
  );
};
