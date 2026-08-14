import React from 'react';
import { personalInfo } from '../data/constants';

export default function Footer({ theme }) {
  const borderClasses = {
    dark: 'border-t border-slate-800/80 text-slate-500',
    light: 'border-t border-slate-200 text-slate-500',
    colorful: 'border-t border-pink-500/10 text-pink-300/60',
  };

  const textClasses = {
    dark: 'text-slate-400',
    light: 'text-slate-600',
    colorful: 'text-pink-200/80',
  };

  return (
    <footer className={`py-12 px-4 transition-all duration-300 ${borderClasses[theme]}`}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
        {/* Left: Name and Copyright */}
        <div className="text-center md:text-left">
          <p className={`font-bold ${textClasses[theme]}`}>
            {personalInfo.name}
          </p>
          <p className="mt-1 text-xs">
            © 2026. All rights reserved.
          </p>
        </div>

        {/* Right: Credits */}
        <div className="text-center md:text-right">
          <p className={textClasses[theme]}>
            Built with <span className="font-semibold">React</span> & <span className="font-semibold">Tailwind CSS</span>
          </p>
          <p className="mt-1 text-xs">
            Styled with Framer Motion & Lucide Icons
          </p>
        </div>
      </div>
    </footer>
  );
}
