import React from 'react';
import { Sun, Moon, Palette } from 'lucide-react';

export default function ThemeSwitcher({ theme, setTheme }) {
  // Themes: 'dark', 'light', 'colorful'
  return (
    <div className="flex items-center gap-1.5 p-1 rounded-full bg-slate-900/20 dark:bg-black/40 border border-slate-500/20">
      <button
        onClick={() => setTheme('light')}
        className={`p-2 rounded-full transition-all duration-300 cursor-pointer ${
          theme === 'light'
            ? 'bg-blue-500 text-white shadow-md scale-105'
            : 'text-slate-400 hover:text-blue-500'
        }`}
        title="Light Theme"
        aria-label="Light Theme"
      >
        <Sun className="w-4 h-4" />
      </button>
      
      <button
        onClick={() => setTheme('dark')}
        className={`p-2 rounded-full transition-all duration-300 cursor-pointer ${
          theme === 'dark'
            ? 'bg-indigo-600 text-white shadow-md scale-105'
            : 'text-slate-400 hover:text-indigo-400'
        }`}
        title="Dark Theme"
        aria-label="Dark Theme"
      >
        <Moon className="w-4 h-4" />
      </button>
      
      <button
        onClick={() => setTheme('colorful')}
        className={`p-2 rounded-full transition-all duration-300 cursor-pointer ${
          theme === 'colorful'
            ? 'bg-gradient-to-r from-yellow-400 to-pink-500 text-white shadow-md scale-105'
            : 'text-slate-400 hover:text-pink-400'
        }`}
        title="Colorful Theme"
        aria-label="Colorful Theme"
      >
        <Palette className="w-4 h-4" />
      </button>
    </div>
  );
}
