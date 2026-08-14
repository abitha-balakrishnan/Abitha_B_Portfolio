import React from 'react';
import { motion } from 'framer-motion';
import { FolderCode, ExternalLink } from 'lucide-react';
import { projects } from '../data/constants';

const Github = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Projects({ theme }) {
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

  const cardBgClasses = {
    dark: 'bg-slate-800/20 border border-slate-700/30 hover:border-indigo-500/40 hover:shadow-indigo-500/10 shadow-2xl',
    light: 'bg-slate-50 border border-slate-200 hover:border-blue-500/40 hover:shadow-blue-500/10 shadow-lg',
    colorful: 'bg-white/5 border border-white/10 hover:border-pink-500/40 hover:shadow-pink-500/10 shadow-2xl',
  };

  const badgeBgClasses = {
    dark: 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20',
    light: 'bg-blue-500/10 text-blue-700 border border-blue-500/20',
    colorful: 'bg-pink-500/10 text-pink-300 border border-pink-500/20',
  };

  const buttonClasses = {
    dark: 'border-indigo-500 text-indigo-400 hover:bg-indigo-500 hover:text-white',
    light: 'border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white',
    colorful: 'border-pink-500 text-pink-400 hover:bg-pink-500 hover:text-white',
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="projects" className="py-24 px-4 relative max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className={`text-xs font-bold uppercase tracking-widest ${accentColorClasses[theme]}`}>
            Projects Portfolio
          </span>
          <h2 className={`text-3xl md:text-4xl font-extrabold mt-2 tracking-tight ${textHeadingClasses[theme]}`}>
            My Creative Showcases
          </h2>
          <div className="w-12 h-1 mx-auto mt-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
        </motion.div>
      </div>

      {/* Projects Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            variants={cardVariants}
            whileHover={{ y: -6, scale: 1.02 }}
            className={`p-8 rounded-3xl backdrop-blur-sm flex flex-col justify-between transition-all duration-300 ${cardBgClasses[theme]}`}
          >
            {/* Top Info */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${badgeBgClasses[theme]}`}>
                  {project.category}
                </span>
                <FolderCode className={`w-6 h-6 ${accentColorClasses[theme]}`} />
              </div>

              <h3 className={`text-2xl font-bold tracking-tight mb-4 ${textHeadingClasses[theme]}`}>
                {project.title}
              </h3>

              <ul className="space-y-3 mb-6">
                {project.description.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <span className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${
                      theme === 'light' ? 'bg-blue-500' : theme === 'dark' ? 'bg-indigo-400' : 'bg-pink-400'
                    }`} />
                    <span className={`text-sm leading-relaxed ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack & Action Button */}
            <div>
              {/* Tech Pills */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tech.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                      theme === 'light'
                        ? 'bg-slate-200/50 text-slate-700'
                        : 'bg-white/5 text-slate-300'
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* View Code Button */}
              <a
                href={project.github}
                className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 border-2 bg-transparent cursor-pointer w-full md:w-auto ${buttonClasses[theme]}`}
              >
                <Github className="w-4 h-4" />
                View Code
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
