
import React from "react";
import SectionCard from "../shared/SectionCard";

const SkillsForm = ({ skills, onSkillsChange }) => {
  return (
    <SectionCard
      title="Technical Skills"
      description="Add each skill on a separate line."
    >
      <div>
        <textarea
          rows={6}
          value={skills}
          onChange={(event) => onSkillsChange(event.target.value)}
          placeholder={"JavaScript\nReact\nNode.js\nPostgreSQL"}
          className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />

        <p className="text-xs text-gray-500 mt-2">
          Press Enter after each skill to create a new bullet point.
        </p>
      </div>
    </SectionCard>
  );
};

export default SkillsForm;
