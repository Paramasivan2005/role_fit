import React from "react";

const TemplateOneExperience = ({ workExperience = [] }) => {
  const experiences = workExperience.filter(
    (item) => item.jobTitle || item.company || item.responsibilities,
  );

  if (experiences.length === 0) return null;

  return (
    <section className="resume-section">
      <h2>Professional Experience</h2>

      {experiences.map((experience, index) => (
        <div className="resume-item" key={experience.id || index}>
          <h3>{experience.jobTitle}</h3>

          <p>
            <strong>{experience.company}</strong>
            {experience.location && ` | ${experience.location}`}
          </p>

          {(experience.startDate || experience.endDate) && (
            <p>
              {experience.startDate || ""}
              {experience.startDate && experience.endDate && " - "}
              {experience.endDate || ""}
            </p>
          )}

          {experience.responsibilities && (
            <ul>
              {experience.responsibilities
                .split("\n")
                .map((item) => item.trim())
                .filter(Boolean)
                .map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
            </ul>
          )}
        </div>
      ))}
    </section>
  );
};

export default TemplateOneExperience;
