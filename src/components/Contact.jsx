import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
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

export default function Contact({ theme }) {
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
    light: 'bg-slate-50 border border-slate-200 hover:border-blue-500/30 hover:bg-white shadow-lg shadow-slate-100',
    colorful: 'bg-white/5 border border-white/10 hover:border-pink-500/30 hover:bg-white/10 shadow-xl shadow-purple-950/10',
  };

  return (
    <section id="contact" className="py-24 px-4 relative max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className={`text-xs font-bold uppercase tracking-widest ${accentColorClasses[theme]}`}>
            Get In Touch
          </span>
          <h2 className={`text-3xl md:text-4xl font-extrabold mt-2 tracking-tight ${textHeadingClasses[theme]}`}>
            Let's Start a Conversation
          </h2>
          <div className="w-12 h-1 mx-auto mt-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
        {/* Left Column: CTA & Socials */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-6"
        >
          <h3 className={`text-2xl font-bold tracking-tight ${textHeadingClasses[theme]}`}>
            Have an exciting opportunity or project?
          </h3>
          
          <p className={`text-base leading-relaxed ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
            I am always open to discussing new roles, collaborations, software development projects, or just chatting about technology. Drop me a message, and I'll get back to you!
          </p>

          {/* Social icons repeated */}
          <div className="pt-4">
            <h4 className={`text-sm font-bold uppercase tracking-wider mb-4 ${theme === 'light' ? 'text-slate-400' : 'text-slate-500'}`}>
              Connect on Socials
            </h4>
            <div className="flex items-center gap-4">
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
          </div>
        </motion.div>

        {/* Right Column: Contact Cards */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="lg:col-span-7 space-y-6 w-full"
        >
          {/* Email Card */}
          <a
            href={`mailto:${personalInfo.email}`}
            className={`flex items-center gap-6 p-6 md:p-8 rounded-3xl transition-all duration-300 group hover:scale-[1.02] ${cardBgClasses[theme]}`}
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
              theme === 'light' ? 'bg-blue-500/10 text-blue-600' : theme === 'dark' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-pink-500/10 text-pink-400'
            }`}>
              <Mail className="w-6 h-6" />
            </div>
            
            <div className="text-left flex-grow">
              <span className={`text-xs font-bold uppercase tracking-wider ${theme === 'light' ? 'text-slate-400' : 'text-slate-500'}`}>
                Email Me
              </span>
              <p className={`text-base md:text-lg font-bold truncate mt-1 ${textHeadingClasses[theme]}`}>
                {personalInfo.email}
              </p>
            </div>
            
            <ArrowRight className={`w-5 h-5 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 ${accentColorClasses[theme]}`} />
          </a>

          {/* Phone Card */}
          <a
            href={`tel:${personalInfo.phone}`}
            className={`flex items-center gap-6 p-6 md:p-8 rounded-3xl transition-all duration-300 group hover:scale-[1.02] ${cardBgClasses[theme]}`}
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
              theme === 'light' ? 'bg-blue-500/10 text-blue-600' : theme === 'dark' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-pink-500/10 text-pink-400'
            }`}>
              <Phone className="w-6 h-6" />
            </div>
            
            <div className="text-left flex-grow">
              <span className={`text-xs font-bold uppercase tracking-wider ${theme === 'light' ? 'text-slate-400' : 'text-slate-500'}`}>
                Call Me
              </span>
              <p className={`text-base md:text-lg font-bold mt-1 ${textHeadingClasses[theme]}`}>
                {personalInfo.phone}
              </p>
            </div>
            
            <ArrowRight className={`w-5 h-5 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 ${accentColorClasses[theme]}`} />
          </a>

          {/* Location Card */}
          <div
            className={`flex items-center gap-6 p-6 md:p-8 rounded-3xl transition-all duration-300 group ${cardBgClasses[theme]}`}
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
              theme === 'light' ? 'bg-blue-500/10 text-blue-600' : theme === 'dark' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-pink-500/10 text-pink-400'
            }`}>
              <MapPin className="w-6 h-6" />
            </div>
            
            <div className="text-left">
              <span className={`text-xs font-bold uppercase tracking-wider ${theme === 'light' ? 'text-slate-400' : 'text-slate-500'}`}>
                Location
              </span>
              <p className={`text-base md:text-lg font-bold mt-1 ${textHeadingClasses[theme]}`}>
                {personalInfo.location}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
