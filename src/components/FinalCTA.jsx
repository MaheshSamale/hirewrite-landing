import React from "react";
import "./FinalCTA.css";
import { FaGithub } from "react-icons/fa";

const FinalCTA = () => {
  return (
    <section className="final-cta-section">
      <div className="cta-container">
        <h2 className="cta-heading">Try HireWrite Now</h2>
        <p className="cta-subheading">
          Save time, stand out, and get hired faster — without writing a single word from scratch.
        </p>

        <div className="cta-buttons">
          <a
            href="https://github.com/MaheshSamale/cover-letter-generator.git"
            target="_blank"
            rel="noopener noreferrer"
            className="github-btn"
          >
            <FaGithub className="icon" />
            View on GitHub
          </a>
        </div>

        <p className="disclaimer">
          HireWrite is free and open-source. No data is stored or uploaded — everything runs in your browser.
        </p>
      </div>
    </section>
  );
};

export default FinalCTA;
