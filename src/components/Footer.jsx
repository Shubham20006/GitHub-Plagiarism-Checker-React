import React from 'react';

const Footer = ({ theme }) => {
  const logoSrc = theme === 'light' 
    ? '/assets/Logo 3 Dark Text  (2).jpg' 
    : '/assets/Logo 3, White Text  (1).png';

  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <img id="bl-logo" src={logoSrc} alt="logo" className="bl-logo" />
            <span>BLAES</span>
            <span>PlagCheck</span>
          </div>
          <p className="footer-copy">&copy; 2026 BridgeLabz. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
