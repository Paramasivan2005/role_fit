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
  // Personal information
  personalInfo = {},
  onPersonalInfoChange,

  // Summary
  summary = "",
  onSummaryChange,

  // Skills
  skills = "",
  onSkillsChange,

  // Projects
  projects = [],
  onProjectChange,
  onAddProject,
  onRemoveProject,

  // Education
  education = [],
  onEducationChange,
  onAddEducation,
  onRemoveEducation,

  // Work Experience
  workExperience = [],
  onWorkExperienceChange,
  onAddWorkExperience,
  onRemoveWorkExperience,

  // Certifications
  certifications = [],
  onCertificationChange,
  onAddCertification,
  onRemoveCertification,

  // Custom sections
  customSections = [],
  onAddCustomSection,
  customSectionData = {},
  onCustomSectionChange,

  // Section navigation
  sectionOrder = [],
  onReorderSections,
  onRemoveSection,
}) => {
  // Active section
  const [activeSection, setActiveSection] = useState(sectionOrder[0] || "");

  // Add section modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Add or restore section
  const handleAddSection = (section) => {
    if (!section) return;

    onAddCustomSection?.(section);

    setActiveSection(section);
    setIsModalOpen(false);
  };

  // Remove section
  const handleSectionRemove = (section) => {
    const remainingSections = sectionOrder.filter((item) => item !== section);

    if (activeSection === section) {
      setActiveSection(remainingSections[0] || "");
    }

    onRemoveSection?.(section);
  };

  // Render active form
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
        if (!activeSection) {
          return (
            <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center">
              <p className="text-sm text-gray-500">No section selected.</p>
              <p className="text-xs text-gray-400 mt-1">
                Add a section to continue building your resume.
              </p>
            </div>
          );
        }

        return (
          <DynamicSectionForm
            sectionTitle={activeSection}
            sectionData={customSectionData[activeSection] || {}}
            onFieldChange={(field, value) =>
              onCustomSectionChange?.(activeSection, field, value)
            }
          />
        );
    }
  };

  // Continue to next section
  const handleContinue = () => {
    const currentIndex = sectionOrder.indexOf(activeSection);

    if (currentIndex !== -1 && currentIndex < sectionOrder.length - 1) {
      setActiveSection(sectionOrder[currentIndex + 1]);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      {/* HEADER */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">
          Edit Your Resume
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Update your information and see the changes in your resume.
        </p>
      </div>

      {/* SECTION NAVIGATION */}
      <SectionNavigation
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        sections={sectionOrder}
        onReorderSections={onReorderSections}
        onRemoveSection={handleSectionRemove}
      />

      {/* ADD SECTION BUTTON */}
      <div className="mb-6 mt-4">
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 border border-blue-500 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-50 transition"
        >
          + Add Section
        </button>
      </div>

      {/* ACTIVE FORM */}
      <div className="min-h-87.5">{renderActiveForm()}</div>

      {/* FOOTER */}
      {sectionOrder.length > 0 && (
        <div className="flex justify-end mt-6">
          <button
            type="button"
            onClick={handleContinue}
            disabled={
              sectionOrder.indexOf(activeSection) === sectionOrder.length - 1
            }
            className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue
          </button>
        </div>
      )}

      {/* ADD SECTION MODAL */}
      <AddSectionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddSection={handleAddSection}
        existingSections={sectionOrder}
      />
    </div>
  );
};

export default ResumeEditorPanel;
