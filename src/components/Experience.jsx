import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Building, CheckCircle2 } from 'lucide-react';
import { experience } from '../data/constants';

export default function Experience({ theme }) {
  const textHeadingClasses = {
    dark: 'text-white',
    light: 'text-slate-900',
    colorful: 'text-white',
  };

  const accentColorClasses = {
    dark: 'text-indigo-400',
    light: 'text-blue-600',
    colorful: 'text-pink-400',
  };

  const borderAccentClasses = {
    dark: 'border-indigo-500',
    light: 'border-blue-500',
    colorful: 'border-pink-500',
  };

  const timelineBgClasses = {
    dark: 'bg-slate-800/20 border border-slate-700/30 hover:border-indigo-500/30 shadow-indigo-950/10',
    light: 'bg-slate-50 border border-slate-200 hover:border-blue-500/30 shadow-slate-100',
    colorful: 'bg-white/5 border border-white/10 hover:border-pink-500/30 shadow-purple-950/20',
  };

  return (
    <section id="experience" className="py-24 px-4 relative max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className={`text-xs font-bold uppercase tracking-widest ${accentColorClasses[theme]}`}>
            Professional Experience
          </span>
          <h2 className={`text-3xl md:text-4xl font-extrabold mt-2 tracking-tight ${textHeadingClasses[theme]}`}>
            My Internship History
          </h2>
          <div className="w-12 h-1 mx-auto mt-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
        </motion.div>
      </div>

      {/* Timeline Wrapper */}
      <div className="relative max-w-4xl mx-auto">
        {/* Central vertical line for desktop, left-aligned line for mobile */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[3px] bg-slate-200 dark:bg-slate-800 -translate-x-[1.5px]" />

        {experience.map((item, idx) => (
          <div key={idx} className="relative flex flex-col md:flex-row md:items-start mb-12">
            {/* Dot marker */}
            <div className={`absolute left-4 md:left-1/2 w-6 h-6 rounded-full border-4 -translate-x-3 md:-translate-x-3 flex items-center justify-center z-10 ${
              theme === 'light' 
                ? 'bg-white border-blue-500' 
                : theme === 'dark' 
                ? 'bg-slate-900 border-indigo-500' 
                : 'bg-purple-950 border-pink-500'
            }`}>
              <div className={`w-1.5 h-1.5 rounded-full ${
                theme === 'light' ? 'bg-blue-500' : theme === 'dark' ? 'bg-indigo-400' : 'bg-pink-400'
              }`} />
            </div>

            {/* Left side: Company / Dates (Visible on Left of timeline for desktop, stacked on mobile) */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full md:w-1/2 pl-12 md:pl-0 md:pr-12 text-left md:text-right flex flex-col items-start md:items-end mt-1 md:mt-0"
            >
              <div className="flex items-center gap-2 mb-2">
                <Building className={`w-5 h-5 ${accentColorClasses[theme]}`} />
                <span className={`text-xl font-bold ${textHeadingClasses[theme]}`}>
                  {item.company}
                </span>
              </div>
              
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-semibold text-sm">
                <Calendar className="w-4 h-4" />
                <span>{item.duration}</span>
              </div>
            </motion.div>

            {/* Right side: Role / Achievements (Visible on Right of timeline for desktop) */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="w-full md:w-1/2 pl-12 mt-6 md:mt-0 text-left"
            >
              <div className={`p-8 rounded-3xl backdrop-blur-sm transition-all duration-300 ${timelineBgClasses[theme]}`}>
                <h3 className={`text-xl font-bold mb-4 ${accentColorClasses[theme]}`}>
                  {item.role}
                </h3>
                
                <ul className="space-y-4">
                  {item.description.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3">
                      <CheckCircle2 className={`w-5 h-5 mt-0.5 flex-shrink-0 ${accentColorClasses[theme]}`} />
                      <span className={`text-sm leading-relaxed ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
