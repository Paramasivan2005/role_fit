import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  captureResumePreview,
  exportManualResumePdf,
} from "../../services/resumeEditor/manualResumeService";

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

const DRAFT_STORAGE_KEY = "rolefit_manual_resume_draft_v1";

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

const createInitialResumeData = () => ({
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

// Read saved draft safely
const getSavedDraft = () => {
  try {
    const savedDraft = localStorage.getItem(DRAFT_STORAGE_KEY);

    return savedDraft ? JSON.parse(savedDraft) : null;
  } catch (error) {
    console.error("Failed to retrieve resume draft:", error);
    return null;
  }
};

const ResumeEditorPage = () => {
  const [isExporting, setIsExporting] = useState(false);
  const location = useLocation();

  // Read the draft only once when the editor mounts
  const [initialDraft] = useState(() => getSavedDraft());

  // Restore the selected template or use the newly selected template
  const [selectedTemplate] = useState(
    () => location.state?.template || initialDraft?.selectedTemplate || null,
  );

  // Main resume state
  const [resumeData, setResumeData] = useState(
    () => initialDraft?.resumeData || createInitialResumeData(),
  );

  // Custom sections
  const [customSections, setCustomSections] = useState(
    () => initialDraft?.customSections || [],
  );

  const [customSectionData, setCustomSectionData] = useState(
    () => initialDraft?.customSectionData || {},
  );

  // Section ordering
  const [sectionOrder, setSectionOrder] = useState(
    () => initialDraft?.sectionOrder || [...DEFAULT_SECTIONS],
  );

  // Auto-save status
  const [saveStatus, setSaveStatus] = useState("Saved");

  // Reorder sections
  const handleReorderSections = (newOrder) => {
    setSectionOrder([...newOrder]);
  };
// handle download pdf
  const handleDownloadPdf = async () => {
    try {
      setIsExporting(true);

      const resumePayload = captureResumePreview();

      await exportManualResumePdf(resumePayload);
    } catch (error) {
      console.error("PDF export failed:", error);
      window.alert(error.message || "Failed to download resume PDF.");
    } finally {
      setIsExporting(false);
    }
  };

  // Remove section
  const handleRemoveSection = (section) => {
    setSectionOrder((prev) => prev.filter((item) => item !== section));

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
        i === index ? { ...project, [field]: value } : project,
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
        i === index ? { ...item, [field]: value } : item,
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
        i === index ? { ...item, [field]: value } : item,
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
        i === index ? { ...item, [field]: value } : item,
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

    setSectionOrder((prev) =>
      prev.includes(section) ? prev : [...prev, section],
    );

    if (!DEFAULT_SECTIONS.includes(section)) {
      setCustomSections((prev) =>
        prev.includes(section) ? prev : [...prev, section],
      );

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

  // AUTO-SAVE DRAFT
  useEffect(() => {
    const draft = {
      resumeData,
      customSections,
      customSectionData,
      sectionOrder,
      selectedTemplate,
      updatedAt: new Date().toISOString(),
    };

    setSaveStatus("Saving...");

    const timeoutId = setTimeout(() => {
      try {
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));

        setSaveStatus("Saved");
      } catch (error) {
        console.error("Failed to save resume draft:", error);
        setSaveStatus("Save failed");
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [
    resumeData,
    customSections,
    customSectionData,
    sectionOrder,
    selectedTemplate,
  ]);

  // Render
  return (
    <div className="md:ml-18 lg:ml-64 min-h-screen bg-gray-100">
      <EditorHeader 
      onDownload={handleDownloadPdf}
      isExporting={isExporting}
      />

      <div className="px-6 pt-6">
        <EditorToolbar />

        {/* Auto-save status */}
        <div className="mt-2 flex justify-end">
          <span
            className={`text-xs ${
              saveStatus === "Save failed" ? "text-red-600" : "text-gray-500"
            }`}
          >
            {saveStatus === "Saving..." && "Saving draft..."}
            {saveStatus === "Saved" && "✓ Draft saved"}
            {saveStatus === "Save failed" && "Draft could not be saved"}
          </span>
        </div>
      </div>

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
