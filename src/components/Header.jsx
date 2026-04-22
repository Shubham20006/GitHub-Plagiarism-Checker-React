import React from 'react';

const Header = ({ theme, toggleTheme }) => {
  const logoSrc = theme === 'light' 
    ? '/assets/Logo 3 Dark Text  (2).jpg' 
    : '/assets/Logo 3, White Text  (1).png';

  return (
    <header className="header" id="header">
      <div className="header-inner">
        <div className="logo" id="logo">
          <img id="bl-logo" src={logoSrc} alt="logo" className="bl-logo" />
          <span className="logo-text"> BLAES</span>
          <span className="logo-text">PlagCheck</span>
        </div>
        <nav className="nav">
          <a href="#how-it-works" className="nav-link" id="nav-how-it-works">How It Works</a>
          <a href="#checker" className="nav-link" id="nav-checker">Check Now</a>
        </nav>
        <button id="theme-toggle" className="theme-toggle" onClick={toggleTheme}>
           {theme === 'light' ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
};

export default Header;
