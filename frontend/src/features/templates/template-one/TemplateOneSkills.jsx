
import React from "react";

const TemplateOneSkills = ({ skills }) => {
  const skillList = (skills || "")
    .split(/\r?\n/)
    .map((skill) => skill.trim())
    .filter(Boolean);

  if (skillList.length === 0) return null;

  return (
    <section className="resume-section">
      <h2>Technical Skills</h2>

      <ul className="list-disc pl-5 space-y-1">
        {skillList.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </section>
  );
};

export default TemplateOneSkills;
