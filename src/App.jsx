import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [theme, setTheme] = useState('dark');

  const getThemeContainerClass = () => {
    if (theme === 'dark') {
      return 'theme-dark bg-slate-900 text-slate-100 min-h-screen w-full overflow-x-hidden';
    }
    if (theme === 'light') {
      return 'theme-light bg-white text-slate-800 min-h-screen w-full overflow-x-hidden';
    }
    return 'theme-colorful bg-gradient-to-br from-purple-950 via-pink-900 to-orange-900 text-white min-h-screen w-full overflow-x-hidden animate-gradient';
  };

  return (
    <div className={getThemeContainerClass()}>
      {/* Sticky Navigation */}
      <Navbar theme={theme} setTheme={setTheme} />
      
      {/* Main Content Layout */}
      <main className="transition-all duration-500">
        {/* Hero Section */}
        <Hero theme={theme} />

        {/* About Section */}
        <About theme={theme} />

        {/* Skills Section */}
        <Skills theme={theme} />

        {/* Experience Section */}
        <Experience theme={theme} />

        {/* Projects Section */}
        <Projects theme={theme} />

        {/* Certifications Section */}
        <Certifications theme={theme} />

        {/* Contact Section */}
        <Contact theme={theme} />
      </main>

      {/* Footer */}
      <Footer theme={theme} />
    </div>
  );
}

export default App;
