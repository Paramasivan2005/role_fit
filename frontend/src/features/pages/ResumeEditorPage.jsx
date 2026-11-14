import React, { useState } from "react";
// Layout components
import EditorHeader from "../components/layouts/EditorHeader";
import EditorLayout from "../components/layouts/EditorLayout";
import EditorToolbar from "../components/layouts/EditorToolbar";

// Editor components
import ResumeEditorPanel from "../components/editor/ResumeEditorPanel";

// Preview components
import ResumePreviewPanel from "../components/editor/ResumePreviewPanel";

const ResumeEditorPage = () => {
  // central resume data
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      fullName: "",
      professionalTitle: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      portfolio: "",
    },

    summary: "",
    skills: "",

    projects: [
      {
        id: 1,
        projectName: "",
        technologies: "",
        description: "",
        githubUrl: "",
        liveDemoUrl: "",
      },
    ],

    education: [
      {
        id: 1,
        degree: "",
        institution: "",
        location: "",
        startYear: "",
        endYear: "",
        grade: "",
      },
    ],
    workExperience: [
      {
        id: 1,
        jobTitle: "",
        company: "",
        location: "",
        startDate: "",
        endDate: "",
        responsibilities: "",
      },
    ],

    certifications: [
      {
        id: 1,
        certificateName: "",
        issuingOrganization: "",
        issueDate: "",
        credentialUrl: "",
      },
    ],
  });

  const [customSections, setCustomSections] = useState([]);
  const [customSectionData, setCustomSectionData] = useState({});

  const handlePersonalInfoChage = (field, value) => {
    setResumeData((previousData) => ({
      ...previousData,
      personalInfo: {
        ...previousData.personalInfo,
        [field]: value,
      },
    }));
  };

  const handleCustomSectionChange = (section, field, value) => {
    setCustomSectionData((previousData) => ({
      ...previousData,
      [section]: {
        ...previousData[section],
        [field]: value,
      },
    }));
  };

  const handleSummaryChange = (value) => {
    setResumeData((previousData) => ({
      ...previousData,
      summary: value,
    }));
  };

  const handleSkillsChange = (value) => {
    setResumeData((previousData) => ({
      ...previousData,
      skills: value,
    }));
  };

  const handleProjectChange = (index, field, value) => {
    setResumeData((previousData) => ({
      ...previousData,
      projects: previousData.projects.map((project, i) =>
        i === index ? { ...project, [field]: value } : project,
      ),
    }));
  };

  const handleAddProject = () => {
    setResumeData((previousData) => ({
      ...previousData,
      projects: [
        ...previousData.projects,
        {
          id: Date.now(),
          projectName: "",
          technologies: "",
          description: "",
          githubUrl: "",
          liveDemoUrl: "",
        },
      ],
    }));
  };

  const handleRemoveProject = (index) => {
    setResumeData((previousData) => ({
      ...previousData,
      projects: previousData.projects.filter((_, i) => i !== index),
    }));
  };

  const handleEducationChange = (index, field, value) => {
    setResumeData((previousData) => ({
      ...previousData,
      education: previousData.education.map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    }));
  };

  const handleAddEducation = () => {
    setResumeData((previousData) => ({
      ...previousData,
      education: [
        ...previousData.education,
        {
          id: Date.now(),
          degree: "",
          institution: "",
          location: "",
          startYear: "",
          endYear: "",
          grade: "",
        },
      ],
    }));
  };

  const handleRemoveEducation = (index) => {
    setResumeData((previousData) => ({
      ...previousData,
      education: previousData.education.filter((_, i) => i !== index),
    }));
  };

  const handleAddCustomSection = (section) => {
    setCustomSections((previousSections) => {
      if (previousSections.includes(section)) {
        return previousSections;
      }

      return [...previousSections, section];
    });
  };

  // work experience handler
  const handleWorkExperienceChange = (index, field, value) => {
    setResumeData((previousData) => ({
      ...previousData,
      workExperience: previousData.workExperience.map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    }));
  };

  const handleAddWorkExperience = () => {
    setResumeData((previousData) => ({
      ...previousData,
      workExperience: [
        ...previousData.workExperience,
        {
          id: Date.now(),
          jobTitle: "",
          company: "",
          location: "",
          startDate: "",
          endDate: "",
          responsibilities: "",
        },
      ],
    }));
  };

  const handleRemoveWorkExperience = (index) => {
    setResumeData((previousData) => ({
      ...previousData,
      workExperience: previousData.workExperience.filter((_, i) => i !== index),
    }));
  };

  // Add Certifications handlers

  const handleCertificationChange = (index, field, value) => {
    setResumeData((previousData) => ({
      ...previousData,
      certifications: previousData.certifications.map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    }));
  };

  const handleAddCertification = () => {
    setResumeData((previousData) => ({
      ...previousData,
      certifications: [
        ...previousData.certifications,
        {
          id: Date.now(),
          certificateName: "",
          issuingOrganization: "",
          issueDate: "",
          credentialUrl: "",
        },
      ],
    }));
  };

  const handleRemoveCertification = (index) => {
    setResumeData((previousData) => ({
      ...previousData,
      certifications: previousData.certifications.filter((_, i) => i !== index),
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
            onPersonalInfoChange={handlePersonalInfoChage}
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
            customSections={customSections}
            onAddCustomSection={handleAddCustomSection}
            customSectionData={customSectionData}
            onCustomSectionChange={handleCustomSectionChange}
            workExperience={resumeData.workExperience}
            onWorkExperienceChange={handleWorkExperienceChange}
            onAddWorkExperience={handleAddWorkExperience}
            onRemoveWorkExperience={handleRemoveWorkExperience}
            certifications={resumeData.certifications}
            onCertificationChange={handleCertificationChange}
            onAddCertification={handleAddCertification}
            onRemoveCertification={handleRemoveCertification}
          />
        }
        previewPanel={
          <ResumePreviewPanel
            personalInfo={resumeData.personalInfo}
            summary={resumeData.summary}
            skills={resumeData.skills}
            projects={resumeData.projects}
            education={resumeData.education}
            customSectionData={customSectionData}
            workExperience={resumeData.workExperience}
            certifications={resumeData.certifications}
          />
        }
      />
    </div>
  );
};

export default ResumeEditorPage;
