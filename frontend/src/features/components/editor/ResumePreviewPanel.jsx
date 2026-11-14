import React from "react";
import ResumePreview from "../preview/ResumePreview";

const ResumePreviewPanel = ({
  personalInfo,
  summary,
  skills,
  projects,
  education,
  customSectionData,
  workExperience,
  certifications,
}) => {
  return (
    <section className="bg-gray-200 rounded-xl p-6">
      {/* Preview Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">Live Preview</h2>
          <p className="text-sm text-gray-500">Your resume will appear here</p>
        </div>

        <span className="text-xs bg-white px-3 py-1.5 rounded-full text-gray-600">
          A4 Preview
        </span>
      </div>

      {/* Resume Paper */}
      <ResumePreview
        personalInfo={personalInfo}
        summary={summary}
        skills={skills}
        projects={projects}
        education={education}
        customSectionData={customSectionData}
        workExperience={workExperience}
        certifications={certifications}
      />
    </section>
  );
};

export default ResumePreviewPanel;
