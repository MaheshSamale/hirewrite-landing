import React from "react";
import "./Footer.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="footer">
      <p className="footer-text">Made with ❤️ by Mahesh</p>
        <div className="footer-content">
          <a
            href="https://github.com/maheshSamale"
            target="_blank"
            rel="noopener noreferrer"
            className="icon github"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/mahesh-samale-a0140b2b2/"
            target="_blank"
            rel="noopener noreferrer"
            className="icon linkedin"
          >
            <FaLinkedin />
          </a>
          <a
            href="mailto:maheshsamale7@gmail.com"
            className="icon email"
            title="Send me an email"
          >
            <FaEnvelope />
          </a>
        </div>
      </footer>

      <button className="back-to-top" onClick={scrollToTop}>
        <FaArrowUp />
      </button>
    </>
  );
};

export default Footer;
