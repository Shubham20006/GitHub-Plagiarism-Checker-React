import React from 'react';

const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <div className="hero-badge" id="hero-badge">
          <span className="pulse-dot"></span>
          AI-Powered Plagiarism Detection
        </div>
        <h1 className="hero-title" id="hero-title">
          Compare <span className="gradient-text">GitHub Repos</span><br />
          for Code Similarity
        </h1>
        <p className="hero-subtitle" id="hero-subtitle">
          Analyze student repositories for plagiarism using advanced semantic and textual similarity
          algorithms. Get instant, detailed comparison reports.
        </p>
        <div className="hero-actions">
          <a href="#checker" className="btn btn-primary" id="hero-cta">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2">
              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Start Checking
          </a>
          <a href="#how-it-works" className="btn btn-ghost" id="hero-learn-more">Learn More</a>
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-value">2</span>
            <span className="stat-label">Analysis Methods</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-value">95%</span>
            <span className="stat-label">Accuracy Rate</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-value">&lt;30s</span>
            <span className="stat-label">Avg. Response</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
