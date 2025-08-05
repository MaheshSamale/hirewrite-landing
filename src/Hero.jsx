import React from 'react';

function Hero() {
  return (
    <div className="hero-container">
      <div className="animated-bg"></div>
      <div className="hero-content">
        <h1>AI-Powered Cover Letter Generator</h1>
        <p>Create personalized cover letters in seconds with the power of GPT!</p>
        <a href="https://github.com/maheshSamale/cover-letter-generator" target="_blank">
          <button className="cta-button">Try it on GitHub</button>
        </a>
      </div>
    </div>
  );
}

export default Hero;
