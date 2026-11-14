
import React from "react";
import SectionCard from "../shared/SectionCard";

const SkillsForm = ({ skills, onSkillsChange }) => {
  return (
    <SectionCard
      title="Technical Skills"
      description="Add your technical and professional skills."
    >
      <div>
        <textarea
          rows={5}
          value={skills}
          onChange={(event) => onSkillsChange(event.target.value)}
          placeholder="Example: JavaScript, React, Node.js, PostgreSQL..."
          className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />

        <p className="text-xs text-gray-500 mt-2">
          Separate your skills using commas.
        </p>
      </div>
    </SectionCard>
  );
};

export default SkillsForm;
