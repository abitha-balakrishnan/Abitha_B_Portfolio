import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, Calendar } from 'lucide-react';
import { certifications } from '../data/constants';

export default function Certifications({ theme }) {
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
    dark: 'bg-slate-800/20 border border-slate-700/30 hover:border-indigo-500/30 hover:bg-slate-800/40 shadow-xl shadow-indigo-950/5',
    light: 'bg-slate-50 border border-slate-200 hover:border-blue-500/30 hover:bg-white shadow-lg shadow-slate-100/50',
    colorful: 'bg-white/5 border border-white/10 hover:border-pink-500/30 hover:bg-white/10 shadow-xl shadow-purple-950/10',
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
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="certifications" className="py-24 px-4 relative max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className={`text-xs font-bold uppercase tracking-widest ${accentColorClasses[theme]}`}>
            Credentials & Achievements
          </span>
          <h2 className={`text-3xl md:text-4xl font-extrabold mt-2 tracking-tight ${textHeadingClasses[theme]}`}>
            My Certifications
          </h2>
          <div className="w-12 h-1 mx-auto mt-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
        </motion.div>
      </div>

      {/* Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {certifications.map((cert, idx) => (
          <motion.div
            key={idx}
            variants={cardVariants}
            whileHover={{ y: -5 }}
            className={`p-6 md:p-8 rounded-3xl backdrop-blur-sm flex flex-col justify-between transition-all duration-300 ${cardBgClasses[theme]}`}
          >
            <div>
              {/* Header inside card */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className={`p-3 rounded-2xl ${
                  theme === 'light' ? 'bg-blue-500/10 text-blue-600' : theme === 'dark' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-pink-500/10 text-pink-400'
                }`}>
                  <Award className="w-6 h-6" />
                </div>
                
                <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${badgeBgClasses[theme]}`}>
                  <Calendar className="w-3 h-3" />
                  {cert.year}
                </span>
              </div>

              {/* Title & Issuer */}
              <h3 className={`text-xl font-bold mb-2 tracking-tight ${textHeadingClasses[theme]}`}>
                {cert.name}
              </h3>
              
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-6">
                {cert.issuer}
              </p>
            </div>

            {/* Link Button */}
            <div>
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 border-2 bg-transparent cursor-pointer w-full md:w-auto ${buttonClasses[theme]}`}
              >
                View Certificate
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
