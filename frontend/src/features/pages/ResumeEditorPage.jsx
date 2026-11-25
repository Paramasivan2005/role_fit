import React, { useState } from "react";
import { useLocation } from "react-router-dom";

// Layout components
import EditorHeader from "../components/layouts/EditorHeader";
import EditorLayout from "../components/layouts/EditorLayout";
import EditorToolbar from "../components/layouts/EditorToolbar";

// Editor components
import ResumeEditorPanel from "../components/editor/ResumeEditorPanel";

// Preview components
import ResumePreviewPanel from "../components/editor/ResumePreviewPanel";

// Default resume sections
const DEFAULT_SECTIONS = [
  "Personal Info",
  "Summary",
  "Skills",
  "Projects",
  "Education",
  "Work Experience",
  "Certifications",
];

const createEmptyProject = () => ({
  id: Date.now() + Math.random(),
  projectName: "",
  technologies: "",
  description: "",
  githubUrl: "",
  liveDemoUrl: "",
});

const createEmptyEducation = () => ({
  id: Date.now() + Math.random(),
  degree: "",
  institution: "",
  location: "",
  startYear: "",
  endYear: "",
  grade: "",
});

const createEmptyWorkExperience = () => ({
  id: Date.now() + Math.random(),
  jobTitle: "",
  company: "",
  location: "",
  startDate: "",
  endDate: "",
  responsibilities: "",
});

const createEmptyCertification = () => ({
  id: Date.now() + Math.random(),
  certificateName: "",
  issuingOrganization: "",
  issueDate: "",
  credentialUrl: "",
});

const ResumeEditorPage = () => {
  const location = useLocation();

  const selectedTemplate = location.state?.template;

  // Main resume state
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      fullName: "",
      professionalTitle: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      portfolio: "",
      github: "",
    },

    summary: "",
    skills: "",

    projects: [createEmptyProject()],
    education: [createEmptyEducation()],
    workExperience: [createEmptyWorkExperience()],
    certifications: [createEmptyCertification()],
  });

  // Custom sections
  const [customSections, setCustomSections] = useState([]);
  const [customSectionData, setCustomSectionData] = useState({});

  // Maintain section order in parent component
  const [sectionOrder, setSectionOrder] = useState([...DEFAULT_SECTIONS]);

  // Reorder sections
  const handleReorderSections = (newOrder) => {
    setSectionOrder([...newOrder]);
  };

  // Remove section
  const handleRemoveSection = (section) => {
    setSectionOrder((prev) => prev.filter((item) => item !== section));

    // Remove from custom section list only
    // Resume data is preserved
    if (!DEFAULT_SECTIONS.includes(section)) {
      setCustomSections((prev) => prev.filter((item) => item !== section));
    }
  };

  // PERSONAL INFORMATION
  const handlePersonalInfoChange = (field, value) => {
    setResumeData((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value,
      },
    }));
  };

  // SUMMARY
  const handleSummaryChange = (value) => {
    setResumeData((prev) => ({
      ...prev,
      summary: value,
    }));
  };

  // SKILLS
  const handleSkillsChange = (value) => {
    setResumeData((prev) => ({
      ...prev,
      skills: value,
    }));
  };

  // PROJECTS
  const handleProjectChange = (index, field, value) => {
    setResumeData((prev) => ({
      ...prev,
      projects: prev.projects.map((project, i) =>
        i === index
          ? {
              ...project,
              [field]: value,
            }
          : project,
      ),
    }));
  };

  const handleAddProject = () => {
    setResumeData((prev) => ({
      ...prev,
      projects: [...prev.projects, createEmptyProject()],
    }));
  };

  const handleRemoveProject = (index) => {
    setResumeData((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index),
    }));
  };

  // EDUCATION
  const handleEducationChange = (index, field, value) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.map((item, i) =>
        i === index
          ? {
              ...item,
              [field]: value,
            }
          : item,
      ),
    }));
  };

  const handleAddEducation = () => {
    setResumeData((prev) => ({
      ...prev,
      education: [...prev.education, createEmptyEducation()],
    }));
  };

  const handleRemoveEducation = (index) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index),
    }));
  };

  // WORK EXPERIENCE
  const handleWorkExperienceChange = (index, field, value) => {
    setResumeData((prev) => ({
      ...prev,
      workExperience: prev.workExperience.map((item, i) =>
        i === index
          ? {
              ...item,
              [field]: value,
            }
          : item,
      ),
    }));
  };

  const handleAddWorkExperience = () => {
    setResumeData((prev) => ({
      ...prev,
      workExperience: [...prev.workExperience, createEmptyWorkExperience()],
    }));
  };

  const handleRemoveWorkExperience = (index) => {
    setResumeData((prev) => ({
      ...prev,
      workExperience: prev.workExperience.filter((_, i) => i !== index),
    }));
  };

  // CERTIFICATIONS
  const handleCertificationChange = (index, field, value) => {
    setResumeData((prev) => ({
      ...prev,
      certifications: prev.certifications.map((item, i) =>
        i === index
          ? {
              ...item,
              [field]: value,
            }
          : item,
      ),
    }));
  };

  const handleAddCertification = () => {
    setResumeData((prev) => ({
      ...prev,
      certifications: [...prev.certifications, createEmptyCertification()],
    }));
  };

  const handleRemoveCertification = (index) => {
    setResumeData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((_, i) => i !== index),
    }));
  };

  // CUSTOM SECTIONS
  const handleAddCustomSection = (section) => {
    if (!section) return;

    // Add or restore section in navigation
    setSectionOrder((prev) =>
      prev.includes(section) ? prev : [...prev, section],
    );

    // Add custom sections separately
    if (!DEFAULT_SECTIONS.includes(section)) {
      setCustomSections((prev) =>
        prev.includes(section) ? prev : [...prev, section],
      );

      // Preserve existing data if section was removed earlier
      setCustomSectionData((prev) => ({
        ...prev,
        [section]: prev[section] || {
          title: "",
          description: "",
        },
      }));
    }
  };

  const handleCustomSectionChange = (section, field, value) => {
    setCustomSectionData((prev) => ({
      ...prev,
      [section]: {
        ...(prev[section] || {}),
        [field]: value,
      },
    }));
  };

  return (
    <div className="md:ml-18 lg:ml-64 min-h-screen bg-gray-100">
      {/* Page Header */}
      <EditorHeader />

      {/* Editor Toolbar */}
      <div className="px-6 pt-6">
        <EditorToolbar />
      </div>

      {/* Main Editor Layout */}
      <EditorLayout
        editorPanel={
          <ResumeEditorPanel
            personalInfo={resumeData.personalInfo}
            onPersonalInfoChange={handlePersonalInfoChange}
            summary={resumeData.summary}
            onSummaryChange={handleSummaryChange}
            skills={resumeData.skills}
            onSkillsChange={handleSkillsChange}
            projects={resumeData.projects}
            onProjectChange={handleProjectChange}
            onAddProject={handleAddProject}
            onRemoveProject={handleRemoveProject}
            education={resumeData.education}
            onEducationChange={handleEducationChange}
            onAddEducation={handleAddEducation}
            onRemoveEducation={handleRemoveEducation}
            workExperience={resumeData.workExperience}
            onWorkExperienceChange={handleWorkExperienceChange}
            onAddWorkExperience={handleAddWorkExperience}
            onRemoveWorkExperience={handleRemoveWorkExperience}
            certifications={resumeData.certifications}
            onCertificationChange={handleCertificationChange}
            onAddCertification={handleAddCertification}
            onRemoveCertification={handleRemoveCertification}
            customSections={customSections}
            onAddCustomSection={handleAddCustomSection}
            customSectionData={customSectionData}
            onCustomSectionChange={handleCustomSectionChange}
            sectionOrder={sectionOrder}
            onReorderSections={handleReorderSections}
            onRemoveSection={handleRemoveSection}
          />
        }
        previewPanel={
          <ResumePreviewPanel
            template={selectedTemplate}
            personalInfo={resumeData.personalInfo}
            summary={resumeData.summary}
            skills={resumeData.skills}
            projects={resumeData.projects}
            education={resumeData.education}
            workExperience={resumeData.workExperience}
            certifications={resumeData.certifications}
            customSections={customSections}
            customSectionData={customSectionData}
            sectionOrder={sectionOrder}
          />
        }
      />
    </div>
  );
};

export default ResumeEditorPage;
