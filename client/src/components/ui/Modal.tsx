import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'lg'
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const maxWidthStyles = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl'
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className={`relative w-full ${maxWidthStyles[maxWidth]} bg-[var(--bg-card)] text-[var(--text-main)] rounded-3xl p-6 sm:p-8 border-3 border-[var(--border-main)] shadow-neo-lg z-10 animate-scale-up my-8 transition-colors`}>
        <div className="flex items-start justify-between pb-4 border-b-2 border-[var(--border-main)] mb-5">
          <div>
            <h3 className="text-2xl font-extrabold text-[var(--text-main)] font-sans tracking-tight">{title}</h3>
            {subtitle && <p className="text-xs text-[var(--text-sub)] font-semibold mt-1">{subtitle}</p>}
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[var(--text-main)] hover:bg-[var(--bg-card-secondary)] rounded-xl border-2 border-[var(--border-main)] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="max-h-[75vh] overflow-y-auto pr-1">
          {children}
        </div>
      </div>
    </div>
  );
};
