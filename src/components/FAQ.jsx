import React, { useState } from 'react';
import './FAQ.css';

const faqs = [
  {
    question: "How do I install it?",
    answer: "You can install it manually by visiting the GitHub repository and following the simple step-by-step instructions. No coding required.",
  },
  {
    question: "Is it really free?",
    answer: "Yes — HireWrite is completely free and open-source. You’re welcome to contribute, fork, or customize it.",
  },
  {
    question: "Will my resume or data be uploaded anywhere?",
    answer: "No. All processing happens locally in your browser. We don’t collect or store any of your personal information or documents.",
  },
  {
    question: "Does it only work on LinkedIn and Naukri?",
    answer: "Right now, yes — but we’re expanding support for other popular job boards like Indeed and Glassdoor.",
  },
  {
    question: "Can I change the writing tone or language?",
    answer: "Coming soon! We're actively working on tone customization (formal, persuasive, casual) and multilingual support for international users.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
  <div className="faq-wrapper">
    <h2 className="faq-heading">Any Doubts</h2>
    <div className="faq-container">
      {faqs.map((faq, index) => (
        <div
          className={`faq-item ${activeIndex === index ? 'active' : ''}`}
          key={index}
        >
          <button
            className="faq-question"
            onClick={() => toggleFAQ(index)}
          >
            {faq.question}
            <span className="faq-toggle-icon">{activeIndex === index ? '-' : '+'}</span>
          </button>
          <div
            className="faq-answer"
            style={{
              maxHeight: activeIndex === index ? '300px' : '0px',
              opacity: activeIndex === index ? 1 : 0,
            }}
          >
            <p>{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
  </section>



  );
};

export default FAQ;
