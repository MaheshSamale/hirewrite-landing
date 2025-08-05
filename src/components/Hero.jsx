import React from "react";
import { motion } from "framer-motion";
import "./Hero.css";
import logo from "../assets/icon.png";

const Hero = () => {
  return (
    <section className="hero-section" id="hero">
      <motion.div
        className="hero-container"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <img src={logo} alt="HireWrite Logo" className="hero-logo" />
        <h1 className="hero-title">
          Stop Guessing. Start Matching with{" "}
          <span className="highlight-underline">HireWrite</span>
        </h1>
        <p className="hero-subtitle">
          Your personal assistant for faster, better, and more targeted job applications.
        </p>
        <motion.a
          href="https://github.com/maheshSamale/cover-letter-generator/"
          className="hero-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Get Started
        </motion.a>

        {/* Demo Video */}
        <div className="hero-video">
          <iframe
            src="https://www.youtube.com/embed/HeMpEDvt3Ak"
            title="HireWrite Demo"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
