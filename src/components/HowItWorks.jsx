import React from "react";
import "./HowItWorks.css";
import step1 from "../assets/step1.png";
import step2 from "../assets/step2.png";
import step3 from "../assets/step3.png";
import step4 from "../assets/step4.png";
import step5 from "../assets/step5.png";

const steps = [
  {
    id: 1,
    title: "Scrape Job Description",
    description:
      "Click once to extract all job details directly from LinkedIn or Naukri. We support rich formatting and job metadata.",
    image: step1,
  },
  {
    id: 2,
    title: "Upload Resume",
    description:
      "Drag-and-drop your resume into the extension. We support most formats — PDF, DOCX, and even plain text.",
    image: step2,
  },
  {
    id: 3,
    title: "View Match Score",
    description:
      "See how well your resume aligns with the job. Get a percentage score and a quick 'Fit' or 'Not Fit' label.",
    image: step3,
  },
  {
    id: 4,
    title: "See AI Suggestions",
    description:
      "Get intelligent advice to improve relevance — like adding missing keywords or improving clarity.",
    image: step4,
  },
  {
    id: 5,
    title: "Generate a Tailored Cover Letter",
    description:
      "AI writes a personalized cover letter using your resume and job description. One click to copy and apply.",
    image: step5,
  },
];

function HowItWorks() {
  return (
    <section className="how-it-works">
      <h2 className="section-title">How It Works</h2>
      <div className="steps-container">
        {steps.map((step) => (
          <div key={step.id} className="step-card">
            <img src={step.image} alt={`Step ${step.id}`} className="step-image" />
            <h3 className="step-title">{`${step.id}. ${step.title}`}</h3>
            <p className="step-description">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;
