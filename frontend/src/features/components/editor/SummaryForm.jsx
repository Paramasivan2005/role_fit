
import React from "react";
import SectionCard from "../shared/SectionCard";

const SummaryForm = ({ summary, onSummaryChange }) => {
  return (
    <SectionCard
      title="Professional Summary"
      description="Write a short introduction about your professional background."
    >
      <div>
        <textarea
          rows={6}
          value={summary}
          onChange={(event) => onSummaryChange(event.target.value)}
          placeholder="Write your professional summary..."
          className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />

        <p className="text-xs text-gray-500 mt-2">
          Briefly describe your skills, experience, and career goals.
        </p>
      </div>
    </SectionCard>
  );
};

export default SummaryForm;
