// src/components/Features.jsx
import React from "react";
import {
  WandSparkles,
  FileText,
  Brain,
  Rocket,
  SearchCheck,
  BadgeCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import "./Features.css";

const features = [
  {
    icon: <WandSparkles size={36} color="#004aad" />,
    title: "AI-Powered Resume Evaluation",
    description:
      "Analyze your resume instantly and get AI-generated feedback to tailor it for your target job.",
  },
  {
    icon: <FileText size={36} color="#004aad" />,
    title: "1-Click Cover Letter Generation",
    description:
      "Generate personalized, job-matching cover letters with just one click — no more generic templates.",
  },
  {
    icon: <Brain size={36} color="#004aad" />,
    title: "Smart Job Description Parsing",
    description:
      "Auto-scrape job descriptions from LinkedIn or Naukri and align your resume to fit perfectly.",
  },
  {
    icon: <Rocket size={36} color="#004aad" />,
    title: "Seamless Browser Integration",
    description:
      "Built as a Chrome/Edge extension, it fits directly into your job-hunting workflow.",
  },
  {
    icon: <SearchCheck size={36} color="#004aad" />,
    title: "Optimized Job Matching",
    description:
      "Match your resume to job descriptions and uncover fit scores powered by AI.",
  },
  {
    icon: <BadgeCheck size={36} color="#004aad" />,
    title: "ATS Compatibility Check",
    description:
      "Ensure your resume passes Applicant Tracking Systems and gets seen by recruiters.",
  },
];

const Features = () => {
  return (
    <section id="features">
    <section className="features-section">
      <div className="container">
        <motion.h2
          className="features-heading"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Features That Help You Get Hired Faster
        </motion.h2>

        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div
              className="feature-card"
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    </section>
  );
};

export default Features;
