import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Library, Database, Wrench, ShieldAlert } from 'lucide-react';
import { skills } from '../data/constants';

export default function Skills({ theme }) {
  const categoryIcons = {
    "Programming Languages": <Code2 className="w-6 h-6" />,
    "Frameworks & Libraries": <Library className="w-6 h-6" />,
    "Databases": <Database className="w-6 h-6" />,
    "Developer Tools": <Wrench className="w-6 h-6" />,
  };

  const cardBgClasses = {
    dark: 'bg-slate-800/40 border border-slate-700/50 hover:border-indigo-500/30 hover:bg-slate-800/60 shadow-xl shadow-indigo-950/10',
    light: 'bg-slate-50 border border-slate-200 hover:border-blue-500/30 hover:bg-white shadow-lg shadow-slate-100',
    colorful: 'bg-white/5 border border-white/10 hover:border-pink-500/30 hover:bg-white/10 shadow-xl shadow-purple-950/20',
  };

  const badgeBgClasses = {
    dark: 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20',
    light: 'bg-blue-500/10 text-blue-700 border border-blue-500/20',
    colorful: 'bg-pink-500/10 text-pink-300 border border-pink-500/20',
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
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  };

  return (
    <section id="skills" className="py-24 px-4 relative max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className={`text-xs font-bold uppercase tracking-widest ${accentColorClasses[theme]}`}>
            Skills & Abilities
          </span>
          <h2 className={`text-3xl md:text-4xl font-extrabold mt-2 tracking-tight ${textHeadingClasses[theme]}`}>
            My Technical Toolbox
          </h2>
          <div className="w-12 h-1 mx-auto mt-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
        </motion.div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {skills.map((category, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ y: -8 }}
            className={`p-8 rounded-3xl backdrop-blur-sm transition-all duration-300 ${cardBgClasses[theme]}`}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${iconBgClasses[theme]}`}>
                {categoryIcons[category.category]}
              </div>
              <h3 className={`text-lg font-bold ${textHeadingClasses[theme]}`}>
                {category.category}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {category.items.map((skill, sIdx) => (
                <div
                  key={sIdx}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:scale-105 ${badgeBgClasses[theme]}`}
                >
                  <span>{skill.name}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-400/50" />
                  <span className="text-[10px] text-slate-500 font-bold lowercase tracking-normal">
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
