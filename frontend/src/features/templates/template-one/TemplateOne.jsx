import React from "react";
import "./TemplateOne.css";

const DEFAULT_SECTION_ORDER = [
  "Personal Info",
  "Summary",
  "Skills",
  "Projects",
  "Education",
  "Work Experience",
  "Certifications",
];

const TemplateOne = ({
  resumeData = {},
  customSections = [],
  customSectionData = {},
  sectionOrder = DEFAULT_SECTION_ORDER,
}) => {
  const {
    personalInfo = {},
    summary = "",
    workExperience = [],
    education = [],
    skills = "",
    projects = [],
    certifications = [],
  } = resumeData;

  const validExperience = workExperience.filter(
    (item) => item.company || item.jobTitle || item.responsibilities,
  );

  const validEducation = education.filter(
    (item) => item.institution || item.degree || item.grade,
  );

  const validProjects = projects.filter(
    (item) => item.projectName || item.description || item.technologies,
  );

  const validCertifications = certifications.filter(
    (item) =>
      item.certificateName || item.issuingOrganization || item.issueDate,
  );

  const skillList =
    typeof skills === "string"
      ? skills
          .split(/\r?\n/)
          .map((skill) => skill.trim())
          .filter(Boolean)
      : [];

  const contactDetails = [
    personalInfo.location,
    personalInfo.email,
    personalInfo.phone,
  ].filter(Boolean);

  const socialLinks = [
    ["LinkedIn", personalInfo.linkedin],
    ["Portfolio", personalInfo.portfolio],
    ["GitHub", personalInfo.github],
  ].filter(([, url]) => url);

  // Render Personal Information
  const renderPersonalInfo = () => (
    <header className="ios-header">
      <h1>{personalInfo.fullName || "Your Name"}</h1>

      <h2>{personalInfo.professionalTitle || ""}</h2>

      <div className="ios-contact">
        {contactDetails.map((detail, index) => (
          <React.Fragment key={index}>
            {index > 0 && <span className="ios-contact-separator">•</span>}
            <span>{detail}</span>
          </React.Fragment>
        ))}
      </div>

      <div className="ios-contact">
        {socialLinks.map(([label, url]) => (
          <a key={label} href={url} target="_blank" rel="noreferrer">
            {label}
          </a>
        ))}
      </div>
    </header>
  );

  // Render Professional Summary
  const renderSummary = () => {
    if (!summary?.trim()) return null;

    return (
      <section className="ios-section resume-section">
        <h3 className="ios-section-title resume-section-title">Professional Summary</h3>
        <p>{summary}</p>
      </section>
    );
  };

  // Render Work Experience
  const renderWorkExperience = () => {
    if (validExperience.length === 0) return null;

    return (
      <section className="ios-section resume-section">
        <h3 className="ios-section-title resume-section-title">Professional Experience</h3>

        {validExperience.map((item, index) => (
          <div className="ios-experience-item" key={item.id || index}>
            <div className="ios-company-row">
              <div className="ios-company">
                {item.company}
                {item.location && ` — ${item.location}`}
              </div>

              <div className="ios-date">
                {item.startDate}
                {item.startDate && item.endDate && " - "}
                {item.endDate || (item.startDate ? "Present" : "")}
              </div>
            </div>

            {item.jobTitle && (
              <div className="ios-job-title">{item.jobTitle}</div>
            )}

            {item.responsibilities && (
              <ul className="ios-bullet-list">
                {item.responsibilities
                  .split(/\r?\n/)
                  .map((text) => text.replace(/^[•●\-]\s*/, "").trim())
                  .filter(Boolean)
                  .map((text, i) => (
                    <li key={i}>{text}</li>
                  ))}
              </ul>
            )}
          </div>
        ))}
      </section>
    );
  };

  // Render Projects
  const renderProjects = () => {
    if (validProjects.length === 0) return null;

    return (
      <section className="ios-section resume-section">
        <h3 className="ios-section-title resume-section-title">Projects</h3>

        {validProjects.map((project, index) => (
          <div className="ios-experience-item" key={project.id || index}>
            <strong>{project.projectName}</strong>

            {project.technologies && (
              <p>
                <strong>Technologies:</strong> {project.technologies}
              </p>
            )}

            {project.description && (
              <ul className="ios-bullet-list">
                {project.description
                  .split(/\r?\n/)
                  .map((line) => line.replace(/^[•●\-]\s*/, "").trim())
                  .filter(Boolean)
                  .map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
              </ul>
            )}

            <div className="ios-contact">
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              )}

              {project.liveDemoUrl && (
                <a href={project.liveDemoUrl} target="_blank" rel="noreferrer">
                  Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </section>
    );
  };

  // Render Education
  const renderEducation = () => {
    if (validEducation.length === 0) return null;

    return (
      <section className="ios-section resume-section">
        <h3 className="ios-section-title resume-section-title">Education</h3>

        {validEducation.map((item, index) => (
          <div className="ios-education-item" key={item.id || index}>
            <div className="ios-education-row">
              <strong className="ios-institution">{item.institution}</strong>

              <span className="ios-location">{item.location}</span>
            </div>

            <div className="ios-degree-row">
              <span>{item.degree}</span>

              <span className="ios-education-date">
                {item.startYear}
                {item.startYear && item.endYear && " - "}
                {item.endYear}
              </span>
            </div>

            {item.grade && <p>Grade: {item.grade}</p>}
          </div>
        ))}
      </section>
    );
  };

  // Render Technical Skills
  const renderSkills = () => {
    if (skillList.length === 0) return null;

    return (
      <section className="ios-section resume-section">
        <h3 className="ios-section-title resume-section-title">Technical Skills</h3>

        <ul className="ios-bullet-list">
          {skillList.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </section>
    );
  };

  // Render Certifications
  const renderCertifications = () => {
    if (validCertifications.length === 0) return null;

    return (
      <section className="ios-section resume-section">
        <h3 className="ios-section-title resume-section-title">Certifications</h3>

        {validCertifications.map((item, index) => (
          <div className="ios-experience-item" key={item.id || index}>
            <strong>{item.certificateName}</strong>

            {item.issuingOrganization && <p>{item.issuingOrganization}</p>}

            {item.issueDate && <p>{item.issueDate}</p>}

            {item.credentialUrl && (
              <a href={item.credentialUrl} target="_blank" rel="noreferrer">
                View Credential
              </a>
            )}
          </div>
        ))}
      </section>
    );
  };

  // Render Custom Sections
  const renderCustomSection = (section) => {
    const data = customSectionData[section] || {};

    if (!data.title && !data.description) return null;

    return (
      <section className="ios-section resume-section" key={section}>
        <h3 className="ios-section-title resume-section-title">{section}</h3>

        {data.title && <strong>{data.title}</strong>}

        {data.description && <p>{data.description}</p>}
      </section>
    );
  };

  // Map section names to their respective render functions
  const sectionRenderers = {
    "Personal Info": renderPersonalInfo,
    Summary: renderSummary,
    Skills: renderSkills,
    Projects: renderProjects,
    Education: renderEducation,
    "Work Experience": renderWorkExperience,
    Certifications: renderCertifications,
  };

  return (
    <div className="resume-template template-one">
      {sectionOrder.map((section) => {
        const renderer = sectionRenderers[section];

        if (renderer) {
          return <React.Fragment key={section}>{renderer()}</React.Fragment>;
        }

        if (customSections.includes(section)) {
          return renderCustomSection(section);
        }

        return null;
      })}
    </div>
  );
};

export default TemplateOne;
