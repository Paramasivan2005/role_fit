import React from "react";
import ResumePreviewHeader from "./ResumePreviewHeader";
import SummaryPreview from "./sections/SummaryPreview";
import SkillsPreview from "./sections/SkillsPreview";
import ProjectsPreview from "./sections/ProjectsPreview";
import EducationPreview from "./sections/EducationPreview";
import WorkExperiencePreview from "./sections/WorkExperiencePreview";
import CertificationsPreview from "./sections/CertificationsPreview";

const ResumePreview = ({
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
    <div className="bg-white shadow-md max-w-162.5 mx-auto min-h-212.5 p-10">
      {/* Resume Header */}
      <ResumePreviewHeader personalInfo={personalInfo} />

      {/* Professional Summary */}
      <SummaryPreview summary={summary} />

      {/* Technical Skills */}
      <SkillsPreview skills={skills} />

      {/* Work Experience */}
      <WorkExperiencePreview workExperience={workExperience} />

      {/* Certifications */}
      <CertificationsPreview certifications={certifications} />

      {/* Projects */}
      <ProjectsPreview projects={projects} />

      {/* Education */}
      <EducationPreview education={education} />

      {/* Custom Sections */}
      {Object.entries(customSectionData || {}).map(
        ([sectionName, sectionData]) => {
          if (!sectionData.title && !sectionData.description) {
            return null;
          }

          return (
            <section key={sectionName} className="mb-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-1 mb-3">
                {sectionName}
              </h2>

              {sectionData.title && (
                <h3 className="text-sm font-semibold text-gray-800 mb-1">
                  {sectionData.title}
                </h3>
              )}

              {sectionData.description && (
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                  {sectionData.description}
                </p>
              )}
            </section>
          );
        },
      )}
    </div>
  );
};

export default ResumePreview;
