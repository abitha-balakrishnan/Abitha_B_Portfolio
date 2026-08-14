import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowDownToLine } from 'lucide-react';
import ThemeSwitcher from './ThemeSwitcher';

export default function Navbar({ theme, setTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  // Theme-specific styles
  const accentGradients = {
    dark: 'from-indigo-500 to-purple-600',
    light: 'from-blue-500 to-cyan-500',
    colorful: 'from-yellow-400 to-pink-500',
  };

  const navTextColors = {
    dark: 'text-slate-300 hover:text-white',
    light: 'text-slate-600 hover:text-blue-600',
    colorful: 'text-pink-100 hover:text-yellow-300',
  };

  const logoColors = {
    dark: 'text-white',
    light: 'text-slate-900',
    colorful: 'text-white',
  };

  const bgClasses = () => {
    if (!scrolled) return 'bg-transparent';
    if (theme === 'dark') return 'bg-slate-900/80 backdrop-blur-md border-b border-slate-800/80';
    if (theme === 'light') return 'bg-white/80 backdrop-blur-md border-b border-slate-200/80';
    return 'bg-purple-950/70 backdrop-blur-md border-b border-pink-500/10';
  };

  const mobileBgClasses = () => {
    if (theme === 'dark') return 'bg-slate-900 border-b border-slate-800';
    if (theme === 'light') return 'bg-white border-b border-slate-200';
    return 'bg-gradient-to-b from-purple-950 to-pink-950 border-b border-pink-500/20';
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${bgClasses()}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Name */}
          <div className="flex-shrink-0">
            <a 
              href="#hero" 
              className={`text-2xl font-extrabold tracking-tight ${logoColors[theme]} flex items-center gap-2`}
            >
              <span className={`w-8 h-8 rounded-lg bg-gradient-to-r ${accentGradients[theme]} flex items-center justify-center text-white text-base font-black`}>
                A
              </span>
              Abitha B
            </a>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-all duration-200 ${navTextColors[theme]}`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Theme Switcher + CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <ThemeSwitcher theme={theme} setTheme={setTheme} />
            <a
              href="https://drive.google.com/drive/folders/16AsthVHoq4mutLgucClTR9DSzhMA3ITm"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r ${accentGradients[theme]} hover:scale-105 transition-all duration-300 shadow-lg cursor-pointer ${
                theme === 'dark' ? 'shadow-indigo-500/20' : theme === 'light' ? 'shadow-blue-500/20' : 'shadow-pink-500/20'
              }`}
            >
              <ArrowDownToLine className="w-3.5 h-3.5" />
              Resume
            </a>
          </div>

          {/* Mobile menu button and theme switcher */}
          <div className="flex items-center space-x-3 md:space-x-4 lg:hidden">
            <ThemeSwitcher theme={theme} setTheme={setTheme} />
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-full cursor-pointer transition-colors duration-200 ${
                theme === 'light' 
                  ? 'text-slate-800 hover:bg-slate-100' 
                  : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        } ${mobileBgClasses()}`}
      >
        <div className="px-4 pt-2 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-semibold ${navTextColors[theme]}`}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-slate-500/20 flex flex-col gap-3 px-3">
            <a
              href="https://drive.google.com/drive/folders/16AsthVHoq4mutLgucClTR9DSzhMA3ITm"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r ${accentGradients[theme]} shadow-md`}
            >
              <ArrowDownToLine className="w-4 h-4" />
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
