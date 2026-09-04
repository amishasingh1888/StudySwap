import React, { useState, useRef, useEffect } from 'react';
import { Sun, Moon, BookOpen, Palette, Check } from 'lucide-react';
import { useTheme, ThemeMode } from '../../context/ThemeContext';

export const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const themes: { id: ThemeMode; label: string; icon: typeof Sun; badge: string; desc: string }[] = [
    {
      id: 'light',
      label: 'Daylight Paper',
      icon: Sun,
      badge: 'Default',
      desc: 'Soft ivory white, low-glare'
    },
    {
      id: 'dark',
      label: 'Midnight Calm',
      icon: Moon,
      badge: 'Dark',
      desc: 'Deep slate, zero eye fatigue'
    },
    {
      id: 'sepia',
      label: 'Eye Comfort',
      icon: BookOpen,
      badge: 'Warm',
      desc: 'Gentle reading cream & amber'
    }
  ];

  const currentThemeObj = themes.find(t => t.id === theme) || themes[0];
  const CurrentIcon = currentThemeObj.icon;

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      {/* Theme Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        title={`Current Theme: ${currentThemeObj.label}`}
        aria-label="Toggle Theme Options"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-black bg-white dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100 text-black text-xs font-black shadow-neo-sm hover:shadow-neo transition-all active:scale-95"
      >
        <CurrentIcon className="w-4 h-4 text-amber-500 dark:text-amber-400" />
        <span className="hidden sm:inline font-sans">{currentThemeObj.label.split(' ')[0]}</span>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 rounded-2xl border-2 border-black bg-white dark:bg-slate-900 dark:border-slate-700 shadow-neo-lg z-50 p-2 space-y-1 animate-scale-up">
          <div className="px-3 py-2 border-b border-neutral-200 dark:border-slate-800">
            <p className="text-[11px] font-black uppercase tracking-wider text-neutral-500 dark:text-slate-400">
              Display & Eye Comfort
            </p>
            <p className="text-xs font-bold text-black dark:text-white">
              Choose subtle color scheme
            </p>
          </div>

          <div className="space-y-1 pt-1">
            {themes.map((t) => {
              const Icon = t.icon;
              const isSelected = theme === t.id;

              return (
                <button
                  key={t.id}
                  onClick={() => {
                    setTheme(t.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-yellow-300 dark:bg-slate-800 text-black dark:text-white border-2 border-black dark:border-slate-600 shadow-neo-sm font-black'
                      : 'text-neutral-800 dark:text-slate-300 hover:bg-neutral-100 dark:hover:bg-slate-800 border-2 border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`p-1.5 rounded-lg border border-black/20 ${
                      t.id === 'light' ? 'bg-amber-100 text-amber-800' :
                      t.id === 'dark' ? 'bg-slate-800 text-cyan-300' :
                      'bg-amber-200 text-yellow-900'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="leading-tight text-xs">{t.label}</p>
                      <p className="text-[10px] font-normal text-neutral-500 dark:text-slate-400">{t.desc}</p>
                    </div>
                  </div>

                  {isSelected && (
                    <Check className="w-4 h-4 text-black dark:text-emerald-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
