import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'yellow' | 'pink' | 'outline' | 'ghost' | 'danger' | 'glow';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-bold tracking-tight rounded-xl border-2 border-black transition-all duration-150 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed active:translate-x-0.5 active:translate-y-0.5';

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs gap-1.5 shadow-neo-sm',
    md: 'px-5 py-2.5 text-sm gap-2 shadow-neo',
    lg: 'px-7 py-3.5 text-base gap-2.5 font-extrabold shadow-neo-lg'
  };

  const variantStyles = {
    primary: 'bg-black text-white hover:bg-neutral-800 hover:shadow-neo-yellow',
    glow: 'bg-hero-yellow text-black hover:bg-yellow-300',
    yellow: 'bg-hero-yellow text-black hover:bg-yellow-300',
    pink: 'bg-hero-pink text-black hover:bg-pink-300',
    secondary: 'bg-white text-black hover:bg-slate-50',
    outline: 'bg-transparent text-black border-2 border-black hover:bg-black hover:text-white',
    ghost: 'bg-transparent text-black border-transparent shadow-none hover:bg-black/5',
    danger: 'bg-rose-500 text-white hover:bg-rose-600'
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <svg className="animate-spin h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      ) : leftIcon}
      <span>{children}</span>
      {!isLoading && rightIcon}
    </button>
  );
};
