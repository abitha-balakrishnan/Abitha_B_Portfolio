import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Code2, BookOpen, Calendar } from 'lucide-react';
import { personalInfo, education } from '../data/constants';

export default function About({ theme }) {
  const statsIcons = {
    "CGPA": <GraduationCap className="w-6 h-6" />,
    "Major Projects": <Code2 className="w-6 h-6" />,
    "Internship": <Briefcase className="w-6 h-6" />,
  };

  const cardBgClasses = {
    dark: 'bg-slate-800/40 border border-slate-700/50 text-slate-300 hover:border-indigo-500/30 shadow-indigo-950/20',
    light: 'bg-slate-50 border border-slate-200 text-slate-600 hover:border-blue-500/30 shadow-slate-100',
    colorful: 'bg-white/5 border border-white/10 text-pink-100 hover:border-pink-500/30 shadow-purple-950/30',
  };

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

  const iconBgClasses = {
    dark: 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20',
    light: 'bg-blue-500/10 text-blue-600 border border-blue-500/20',
    colorful: 'bg-pink-500/10 text-pink-400 border border-pink-500/20',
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
    <section id="about" className="py-24 px-4 relative max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className={`text-xs font-bold uppercase tracking-widest ${accentColorClasses[theme]}`}>
            About Me
          </span>
          <h2 className={`text-3xl md:text-4xl font-extrabold mt-2 tracking-tight ${textHeadingClasses[theme]}`}>
            My Academic Journey & Goals
          </h2>
          <div className="w-12 h-1 mx-auto mt-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column - Objective and Stats */}
        <div className="lg:col-span-6 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`p-8 rounded-3xl backdrop-blur-sm ${
              theme === 'light' ? 'bg-slate-50 border border-slate-200' : 'bg-slate-800/20 border border-slate-700/30'
            }`}
          >
            <h3 className={`text-xl font-bold mb-4 ${textHeadingClasses[theme]}`}>
              Career Objective
            </h3>
            <p className={`text-base leading-relaxed ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
              {personalInfo.objective}
            </p>
          </motion.div>

          {/* Stats Row Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {personalInfo.stats.map((stat, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                className={`p-6 rounded-2xl flex flex-col items-center text-center transition-all duration-300 ${cardBgClasses[theme]}`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${iconBgClasses[theme]}`}>
                  {statsIcons[stat.label]}
                </div>
                <span className={`text-3xl font-extrabold tracking-tight ${textHeadingClasses[theme]}`}>
                  {stat.value}
                </span>
                <span className={`text-sm font-semibold mt-1 ${accentColorClasses[theme]}`}>
                  {stat.label}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {stat.desc}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Right Column - Education Details */}
        <div className="lg:col-span-6 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`p-8 rounded-3xl backdrop-blur-sm ${
              theme === 'light' ? 'bg-slate-50 border border-slate-200' : 'bg-slate-800/20 border border-slate-700/30'
            }`}
          >
            <h3 className={`text-xl font-bold mb-6 flex items-center gap-2 ${textHeadingClasses[theme]}`}>
              <BookOpen className={`w-5 h-5 ${accentColorClasses[theme]}`} />
              Education
            </h3>

            <div className="space-y-8 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-200 dark:before:bg-slate-800">
              {education.map((edu, idx) => (
                <div key={idx} className="relative pl-8">
                  {/* Timeline bullet */}
                  <div className={`absolute left-0 top-1.5 w-6.5 h-6.5 rounded-full flex items-center justify-center -translate-x-[11px] border-4 ${
                    theme === 'light' ? 'bg-white border-blue-500' : theme === 'dark' ? 'bg-slate-900 border-indigo-500' : 'bg-purple-950 border-pink-500'
                  }`}>
                    <div className="w-1.5 h-1.5 rounded-full bg-current text-slate-400" />
                  </div>

                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-500/10 text-slate-500 dark:text-slate-400 mb-2">
                      <Calendar className="w-3 h-3" />
                      {edu.duration}
                    </span>
                    <h4 className={`text-lg font-bold ${textHeadingClasses[theme]}`}>
                      {edu.institution}
                    </h4>
                    <p className={`text-sm mt-1 font-medium ${accentColorClasses[theme]}`}>
                      {edu.degree}
                    </p>
                    <p className="text-sm font-semibold mt-2 text-slate-500 dark:text-slate-400">
                      {edu.grade}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
