import React from "react";

const TemplateOneSummary = ({ summary }) => {
  if (!summary?.trim()) return null;

  return (
    <section className="resume-section">
      <h2>Professional Summary</h2>

      <p className="resume-summary">
        {summary}
      </p>
    </section>
  );
};

export default TemplateOneSummary;
