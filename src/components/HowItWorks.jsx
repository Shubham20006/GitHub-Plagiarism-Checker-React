import React from 'react';

const HowItWorks = () => {
  return (
    <section className="section" id="how-it-works">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Process</span>
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">Three simple steps to detect code similarities across repositories</p>
        </div>
        <div className="steps-grid">
          <div className="step-card" id="step-1">
            <div className="step-number">01</div>
            <div className="step-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.553-4.07a4.5 4.5 0 00-6.364 0L4.5 11.5" />
                <path d="M10.5 6h6a2 2 0 012 2v6" />
              </svg>
            </div>
            <h3 className="step-title">Add GitHub URLs</h3>
            <p className="step-desc">Paste the GitHub repository URLs of the student and their peers for comparison.</p>
          </div>
          <div className="step-card" id="step-2">
            <div className="step-number">02</div>
            <div className="step-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19 14.5M14.25 3.104c.251.023.501.05.75.082M5 14.5l4.159 4.159c.473.473 1.25.473 1.723 0L15 14.5m4 0l-4.159 4.159" />
              </svg>
            </div>
            <h3 className="step-title">AI Analysis</h3>
            <p className="step-desc">Our engine runs semantic & textual similarity checks on all file pairs across repos.</p>
          </div>
          <div className="step-card" id="step-3">
            <div className="step-number">03</div>
            <div className="step-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zm6.75-4.5c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zm6.75-4.5c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
              </svg>
            </div>
            <h3 className="step-title">View Results</h3>
            <p className="step-desc">Get a detailed breakdown with confidence scores, similarity metrics, and plagiarism flags.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
