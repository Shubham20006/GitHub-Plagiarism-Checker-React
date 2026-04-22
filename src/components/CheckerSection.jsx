import React, { useState, useRef } from 'react';

const CheckerSection = () => {
  const [primaryUrl, setPrimaryUrl] = useState('');
  const [peerUrls, setPeerUrls] = useState(['']); // Start with one empty peer url
  const [useGemini, setUseGemini] = useState(false);
  
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'error' | 'success'
  const [loadingText, setLoadingText] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [results, setResults] = useState([]);
  
  const loadingRef = useRef(null);
  const errorRef = useRef(null);
  const resultsRef = useRef(null);

  const handleAddPeer = () => {
    setPeerUrls([...peerUrls, '']);
  };

  const handleRemovePeer = (index) => {
    const updated = peerUrls.filter((_, i) => i !== index);
    setPeerUrls(updated);
  };

  const handlePeerChange = (index, value) => {
    const updated = [...peerUrls];
    updated[index] = value;
    setPeerUrls(updated);
  };

  const scrollIntoView = (ref) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };
  
  const scrollResultsIntoView = () => {
    if(resultsRef.current){
        resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  const showError = (msg) => {
    setStatus('error');
    setErrorMessage(msg);
    setTimeout(() => scrollIntoView(errorRef), 100);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setLoadingText('Submitting repositories...');
    
    setTimeout(() => scrollIntoView(loadingRef), 100);

    // Filter out potential empty strings from peers
    const validPeers = peerUrls.filter(url => url.trim() !== '');
    const gitUrls = [primaryUrl, ...validPeers];

    try {
      const response = await fetch("https://bl-assginiq-automation-187791816934.asia-south1.run.app/api/v1/plag-check/check-plagiarism", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          git_urls: gitUrls,
          use_gemini: useGemini
        })
      });

      if (!response.ok) throw new Error();

      const data = await response.json();
      const taskId = data?.task_id;

      if (!taskId) throw new Error();

      pollJobStatus(taskId);
    } catch {
      showError("Failed to analyze repositories.");
    }
  };

  const pollJobStatus = async (taskId) => {
    const statusUrl = `https://bl-assginiq-automation-187791816934.asia-south1.run.app/api/v1/plag-check/job-status/${taskId}`;
    let attempts = 0;
    const maxAttempts = 60;

    const interval = setInterval(async () => {
      try {
        attempts++;
        const res = await fetch(statusUrl);
        const data = await res.json();
        const jobStatus = data?.payload?.status || data?.status;

        setLoadingText(`Status: ${jobStatus} (${attempts})`);

        if (jobStatus === "SUCCESS") {
          clearInterval(interval);
          setLoadingText("Finalizing results...");
          await fetchFinalResult(taskId);
        }

        if (jobStatus === "FAILURE") {
          clearInterval(interval);
          showError("Analysis failed.");
        }

        if (attempts >= maxAttempts) {
          clearInterval(interval);
          showError("Analysis timed out.");
        }
      } catch {
        clearInterval(interval);
        showError("Polling failed.");
      }
    }, 2000);
  };

  const fetchFinalResult = async (taskId) => {
    try {
      const resultUrl = `https://bl-assginiq-automation-187791816934.asia-south1.run.app/api/v1/plag-check/task-result/${taskId}`;
      const res = await fetch(resultUrl);
      const data = await res.json();
      
      const resData = data?.payload?.result?.result;
      if (!resData || !Array.isArray(resData)) throw new Error();

      processResults(resData);
    } catch {
      showError("Failed to fetch results.");
    }
  };

  const processResults = (resData) => {
    const uniquePairs = new Map();

    resData.forEach((result) => {
      result.comparisons.forEach((comp) => {
        const pairKey = [result.student, comp.other_student].sort().join("-");

        if (!uniquePairs.has(pairKey)) {
          uniquePairs.set(pairKey, {
            student1: result.student,
            student2: comp.other_student,
            textual: comp.textual_similarity,
            semantic: comp.semantic_similarity,
            cosine: comp.cosine_similarity,
            confidence: comp.confidence,
            plagiarism: comp.is_plagiarism
          });
        }
      });
    });

    setResults(Array.from(uniquePairs.values()));
    setStatus('success');
    setTimeout(() => scrollResultsIntoView(), 100);
  };

  const totalPairs = results.length;
  const flagged = results.filter(p => p.plagiarism === true).length;
  const clean = totalPairs - flagged;

  return (
    <section className="section checker-section" id="checker">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Analyze</span>
          <h2 className="section-title">Check Plagiarism</h2>
          <p className="section-subtitle">Enter GitHub repository URLs to compare code similarity</p>
        </div>

        <div className="checker-card" id="checker-card">
          <form id="plagiarism-form" className="checker-form" onSubmit={handleSubmit}>
            <div className="url-inputs" id="url-inputs">
              <div className="url-group primary-url">
                <label className="url-label">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  Primary Student Repository
                </label>
                <div className="input-wrapper">
                  <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                  <input 
                    type="url" 
                    className="url-input" 
                    id="primary-url"
                    placeholder="https://github.com/username/repository" 
                    value={primaryUrl}
                    onChange={(e) => setPrimaryUrl(e.target.value)}
                    required 
                  />
                </div>
              </div>

              <div className="peers-section">
                <label className="url-label">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 00-3-3.87m-4-12a4 4 0 010 7.75" />
                  </svg>
                  Peer Repositories to Compare
                </label>
                <div id="peer-urls-container">
                  {peerUrls.map((url, index) => (
                    <div className="peer-url-row" key={index}>
                      <div className="input-wrapper">
                        <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                        </svg>
                        <input 
                          type="url" 
                          className="url-input peer-input"
                          placeholder="https://github.com/peer/repository" 
                          value={url}
                          onChange={(e) => handlePeerChange(index, e.target.value)}
                          required 
                        />
                      </div>
                      <button 
                        type="button" 
                        className="btn-icon btn-remove-peer" 
                        title="Remove" 
                        onClick={() => handleRemovePeer(index)}
                        disabled={peerUrls.length === 1}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
                <button type="button" id="add-peer-btn" className="btn btn-add-peer" onClick={handleAddPeer}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14m-7-7h14" />
                  </svg>
                  Add Another Peer
                </button>
              </div>
            </div>

            <div className="form-options">
              <label className="toggle-wrapper" id="gemini-toggle-wrapper">
                <input 
                  type="checkbox" 
                  id="use-gemini-toggle" 
                  className="toggle-input" 
                  checked={useGemini}
                  onChange={(e) => setUseGemini(e.target.checked)}
                />
                <span className="toggle-slider"></span>
                <span className="toggle-label">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Use Gemini AI Analysis
                </span>
              </label>
            </div>

            <button 
              type="submit" 
              id="submit-btn" 
              className={`btn btn-primary btn-submit ${status === 'loading' ? 'loading' : ''}`}
              disabled={status === 'loading'}
            >
              <span className="btn-text">Analyze Repositories</span>
              <span className="btn-loading">
                <div className="spinner"></div>
                Analyzing...
              </span>
            </button>
          </form>
        </div>

        {/* Loading State */}
        {status === 'loading' && (
          <div id="loading-state" className="loading-state" ref={loadingRef}>
            <div className="loading-card">
              <div className="loading-animation">
                <div className="orbit"><div className="orbit-dot"></div></div>
                <div className="orbit orbit-2"><div className="orbit-dot"></div></div>
                <div className="orbit orbit-3"><div className="orbit-dot"></div></div>
                <svg className="loading-center-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </div>
              <h3 className="loading-title">Analyzing Repositories...</h3>
              <p className="loading-subtitle">Comparing code structures, checking semantic similarity, and generating your report.</p>
              <div className="loading-progress">
                <div className="loading-progress-bar" id="loading-progress-bar"></div>
              </div>
              <p className="loading-status" id="loading-status">{loadingText}</p>
            </div>
          </div>
        )}

        {/* Results Section */}
        {status === 'success' && (
          <div id="results-section" className="results-section" ref={resultsRef}>
            <div className="report-summary">
              <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '15px' }}>Plagiarism Report</h2>
              <p style={{ color: '#aaa', fontSize: '14px', marginBottom: '10px' }}>
                This report shows similarity analysis between student repositories. Each row represents a comparison between two students.
              </p>
              <p style={{ marginBottom: '15px' }}>
                <strong>Total:</strong> {totalPairs} &nbsp; | &nbsp;
                <strong>Clean:</strong> {clean} &nbsp; | &nbsp;
                <strong>Plagiarism:</strong> {flagged}
              </p>
            </div>
            <div className="table-wrapper">
              <table className="result-table">
                <thead>
                  <tr>
                    <th>Student 1</th>
                    <th>Student 2</th>
                    <th>Textual %</th>
                    <th>Semantic %</th>
                    <th>Cosine %</th>
                    <th>Confidence %</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((pair, idx) => {
                    const statusClass = pair.plagiarism ? "flag-red" : "flag-green";
                    const statusText = pair.plagiarism ? "Plagiarism" : "Clean";
                    return (
                      <tr key={idx}>
                        <td>{pair.student1}</td>
                        <td>{pair.student2}</td>
                        <td>{(pair.textual * 100).toFixed(1)}%</td>
                        <td>{(pair.semantic * 100).toFixed(1)}%</td>
                        <td>{(pair.cosine * 100).toFixed(1)}%</td>
                        <td>{(pair.confidence * 100).toFixed(1)}%</td>
                        <td>
                          <span className={`plag-flag ${statusClass}`}>
                            {statusText}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Error State */}
        {status === 'error' && (
          <div id="error-state" className="error-state" ref={errorRef}>
            <div className="error-card">
              <div className="error-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                </svg>
              </div>
              <h3 className="error-title">Analysis Failed</h3>
              <p className="error-message" id="error-message">{errorMessage}</p>
              <button className="btn btn-primary" id="retry-btn" onClick={() => setStatus('idle')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Try Again
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CheckerSection;
