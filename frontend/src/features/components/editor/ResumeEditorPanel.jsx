import React, { useState } from "react";

// Navigation
import SectionNavigation from "./SectionNavigation";

// Forms
import PersonalInfoForm from "./PersonalInfoForm";
import SummaryForm from "./SummaryForm";
import SkillsForm from "./SkillsForm";
import ProjectsForm from "./ProjectsForm";
import EducationForm from "./EducationForm";
import DynamicSectionForm from "./DynamicSectionForm";
import WorkExperienceForm from "./WorkExperienceForm";
import CertificationsForm from "./CertificationsForm";

// Modal
import AddSectionModal from "./AddSectionModal";

const ResumeEditorPanel = ({
  personalInfo,
  onPersonalInfoChange,
  summary,
  onSummaryChange,
  skills,
  onSkillsChange,
  projects,
  onProjectChange,
  onAddProject,
  onRemoveProject,
  education,
  onEducationChange,
  onAddEducation,
  onRemoveEducation,
  customSections,
  onAddCustomSection,
  customSectionData,
  onCustomSectionChange,
  workExperience,
  onWorkExperienceChange,
  onAddWorkExperience,
  onRemoveWorkExperience,

  certifications,
  onCertificationChange,
  onAddCertification,
  onRemoveCertification,
}) => {
  const [activeSection, setActiveSection] = useState("Personal Info");

  const [isModalOpen, setIsModalOpen] = useState(false);

  // Add custom section
  const handleAddSection = (section) => {
    onAddCustomSection(section);

    setActiveSection(section);
    setIsModalOpen(false);
  };

  // Display selected form
  const renderActiveForm = () => {
    switch (activeSection) {
      case "Personal Info":
        return (
          <PersonalInfoForm
            personalInfo={personalInfo}
            onFieldChange={onPersonalInfoChange}
          />
        );

      case "Summary":
        return (
          <SummaryForm summary={summary} onSummaryChange={onSummaryChange} />
        );

      case "Skills":
        return <SkillsForm skills={skills} onSkillsChange={onSkillsChange} />;

      case "Projects":
        return (
          <ProjectsForm
            projects={projects}
            onProjectChange={onProjectChange}
            onAddProject={onAddProject}
            onRemoveProject={onRemoveProject}
          />
        );

      case "Education":
        return (
          <EducationForm
            education={education}
            onEducationChange={onEducationChange}
            onAddEducation={onAddEducation}
            onRemoveEducation={onRemoveEducation}
          />
        );

      case "Work Experience":
        return (
          <WorkExperienceForm
            workExperience={workExperience}
            onWorkExperienceChange={onWorkExperienceChange}
            onAddWorkExperience={onAddWorkExperience}
            onRemoveWorkExperience={onRemoveWorkExperience}
          />
        );

      case "Certifications":
        return (
          <CertificationsForm
            certifications={certifications}
            onCertificationChange={onCertificationChange}
            onAddCertification={onAddCertification}
            onRemoveCertification={onRemoveCertification}
          />
        );

      default:
        return (
          <DynamicSectionForm
            sectionTitle={activeSection}
            sectionData={customSectionData[activeSection] || {}}
            onFieldChange={(field, value) =>
              onCustomSectionChange(activeSection, field, value)
            }
          />
        );
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">
          Edit Your Resume
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Update your information and see the changes in your resume.
        </p>
      </div>

      <SectionNavigation
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        customSections={customSections}
      />

      <div className="mb-6">
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 border border-blue-500 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-50 transition"
        >
          + Add Section
        </button>
      </div>

      <div className="min-h-87.5">{renderActiveForm()}</div>

      <div className="flex justify-end mt-6">
        <button
          type="button"
          className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition"
        >
          Continue
        </button>
      </div>

      <AddSectionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddSection={handleAddSection}
      />
    </div>
  );
};

export default ResumeEditorPanel;
