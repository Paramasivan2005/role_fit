
import React from "react";

const SkillsPreview = ({ skills }) => {
  const skillList = (skills || "")
    .split(/\r?\n/)
    .map((skill) => skill.trim())
    .filter(Boolean);

  if (skillList.length === 0) return null;

  return (
    <section className="mb-6">
      <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-1 mb-3">
        Technical Skills
      </h2>

      <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
        {skillList.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </section>
  );
};

export default SkillsPreview;
