import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { personalInfo } from '../data/constants';

const Github = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Hero({ theme }) {
  const titles = ["IT Student", "Full-Stack Developer", "AI Enthusiast"];
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [delta, setDelta] = useState(120);

  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, delta);
    return () => clearInterval(ticker);
  }, [text, delta]);

  const tick = () => {
    let i = loopNum % titles.length;
    let fullText = titles[i];
    let updatedText = isDeleting
      ? fullText.substring(0, text.length - 1)
      : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setDelta(60); // speed up deleting
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setDelta(1500); // hold word
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setDelta(120); // typing speed
    }
  };

  const accentGradients = {
    dark: 'from-indigo-500 via-indigo-600 to-purple-600',
    light: 'from-blue-500 via-blue-600 to-cyan-500',
    colorful: 'from-yellow-400 via-pink-500 to-rose-500',
  };

  const shadowClasses = {
    dark: 'shadow-indigo-500/20',
    light: 'shadow-blue-500/20',
    colorful: 'shadow-pink-500/20',
  };

  const textGradientClasses = {
    dark: 'bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent',
    light: 'bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent',
    colorful: 'bg-gradient-to-r from-yellow-300 to-pink-400 bg-clip-text text-transparent',
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 px-4 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10 py-12">
        {/* Left Column - Content */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className={`text-base md:text-lg font-bold tracking-wider uppercase ${
              theme === 'light' ? 'text-blue-600' : 'text-indigo-400'
            }`}>
              Hi, I'm
            </span>
            <h1 className={`text-5xl md:text-7xl font-extrabold mt-3 tracking-tight leading-[1.1]`}>
              <span className={`bg-gradient-to-r ${accentGradients[theme]} bg-clip-text text-transparent`}>
                {personalInfo.name}
              </span>
            </h1>
            
            <h2 className="text-2xl md:text-3xl font-semibold mt-4 h-12 flex items-center">
              <span>A passionate&nbsp;</span>
              <span className={textGradientClasses[theme]}>{text}</span>
              <span className="w-1 h-8 ml-1 bg-current animate-pulse"></span>
            </h2>

            <p className={`mt-6 text-base md:text-lg leading-relaxed max-w-xl ${
              theme === 'light' ? 'text-slate-600' : 'text-slate-300'
            }`}>
              {personalInfo.objective}
            </p>

            {/* Buttons Row */}
            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="#projects"
                className={`inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r ${accentGradients[theme]} hover:scale-105 hover:shadow-xl transition-all duration-300 shadow-lg ${shadowClasses[theme]} cursor-pointer`}
              >
                View My Work
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="https://drive.google.com/drive/folders/16AsthVHoq4mutLgucClTR9DSzhMA3ITm"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 border-2 bg-transparent hover:text-white cursor-pointer ${
                  theme === 'light'
                    ? 'border-blue-500 text-blue-600 hover:bg-blue-500'
                    : theme === 'dark'
                    ? 'border-indigo-500 text-indigo-400 hover:bg-indigo-500'
                    : 'border-pink-500 text-pink-400 hover:bg-pink-500'
                }`}
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </div>

            {/* Social Links Row */}
            <div className="flex items-center gap-4 mt-12">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`group w-11 h-11 flex items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-1 ${
                  theme === 'light'
                    ? 'bg-slate-900/5 hover:bg-slate-900 text-slate-800'
                    : 'bg-white/5 hover:bg-white text-white'
                }`}
                title="GitHub"
              >
                <Github className={`w-5 h-5 transition-colors duration-300 ${
                  theme === 'light' ? 'group-hover:text-white text-slate-700' : 'group-hover:text-slate-900 text-slate-300'
                }`} />
              </a>

              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className={`group w-11 h-11 flex items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-1 ${
                  theme === 'light'
                    ? 'bg-slate-900/5 hover:bg-orange-500 text-slate-800'
                    : 'bg-white/5 hover:bg-orange-500 text-white'
                }`}
                title="LeetCode"
              >
                <svg
                  viewBox="0 0 24 24"
                  className={`w-5 h-5 transition-colors duration-300 ${
                    theme === 'light' 
                      ? 'group-hover:text-white text-slate-700 fill-current' 
                      : 'group-hover:text-white text-slate-300 fill-current'
                  }`}
                >
                  <path d="M16.102 17.93l-2.697 2.607c-.466.45-1.211.45-1.677 0l-4.51-4.359a1.906 1.906 0 0 1 0-2.73l4.51-4.359c.466-.45 1.211-.45 1.677 0l-2.697-2.606a1.083 1.083 0 0 0 1.53 0 1.025 1.025 0 0 0 0-1.479l-2.697-2.606c-1.312-1.267-3.439-1.267-4.75 0l-4.51 4.359a3.958 3.958 0 0 0 0 5.679l4.51 4.359c1.312 1.268 3.44 1.268 4.75 0l2.697-2.607a1.025 1.025 0 0 0 0-1.478 1.083 1.083 0 0 0-1.53 0z" />
                  <path d="M22 11.243H9.721a1.04 1.04 0 0 0-1.04 1.04c0 .575.466 1.04 1.04 1.04H22c.575 0 1.04-.465 1.04-1.04 0-.574-.465-1.04-1.04-1.04z" />
                </svg>
              </a>

              <a
                href={personalInfo.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                className={`group w-11 h-11 flex items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-1 ${
                  theme === 'light'
                    ? 'bg-slate-900/5 hover:bg-green-600 text-slate-800'
                    : 'bg-white/5 hover:bg-green-600 text-white'
                }`}
                title="HackerRank"
              >
                <svg
                  viewBox="0 0 24 24"
                  className={`w-5 h-5 transition-colors duration-300 ${
                    theme === 'light' 
                      ? 'group-hover:text-white text-slate-700 fill-current' 
                      : 'group-hover:text-white text-slate-300 fill-current'
                  }`}
                >
                  <path d="M12 0L1.6 6v12L12 24l10.4-6V6L12 0zm7.1 16.3l-2.5 1.4-4.6-8.1v8.1H9.2v-12h2.8l4.6 8.1V5.7h2.8v10.6z" />
                </svg>
              </a>

              <a
                href={personalInfo.linkedin}
                title="LinkedIn (Coming soon)"
                className={`group w-11 h-11 flex items-center justify-center rounded-full transition-all duration-300 cursor-not-allowed ${
                  theme === 'light'
                    ? 'bg-slate-900/5 text-slate-400'
                    : 'bg-white/5 text-slate-500'
                }`}
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column - Profile Image */}
        <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            {/* Pulsing glow behind the photo */}
            <div className={`absolute -inset-1.5 rounded-full bg-gradient-to-r ${accentGradients[theme]} opacity-70 blur-md animate-glow-pulse z-0`} />

            {/* Profile Photo Wrapper */}
            <div className={`relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 z-10 animate-float ${
              theme === 'light' ? 'border-white shadow-xl' : 'border-slate-800 shadow-2xl'
            }`}>
              <img
                src="/profile_photo.jpeg"
                alt={personalInfo.name}
                className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
