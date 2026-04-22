import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import CheckerSection from './components/CheckerSection';
import Footer from './components/Footer';

function App() {
  const [theme, setTheme] = useState('dark');

  // Initialize theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setTheme('light');
      document.body.classList.add('light-theme');
    } else {
      setTheme('dark');
      document.body.classList.remove('light-theme');
    }
  }, []);

  const toggleTheme = () => {
    if (theme === 'dark') {
      document.body.classList.add('light-theme');
      setTheme('light');
      localStorage.setItem('theme', 'light');
    } else {
      document.body.classList.remove('light-theme');
      setTheme('dark');
      localStorage.setItem('theme', 'dark');
    }
  };

  return (
    <>
      {/* Animated background elements */}
      <div className="bg-grid"></div>
      <div className="bg-glow bg-glow-1"></div>
      <div className="bg-glow bg-glow-2"></div>
      <div className="bg-glow bg-glow-3"></div>

      <Header theme={theme} toggleTheme={toggleTheme} />
      
      <main>
        <Hero />
        <HowItWorks />
        <CheckerSection />
      </main>

      <Footer theme={theme} />
    </>
  );
}

export default App;
