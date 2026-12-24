import React from "react";
import "./TemplateThree.css";

const DEFAULT_SECTION_ORDER = [
  "Personal Info",
  "Summary",
  "Education",
  "Work Experience",
  "Projects",
  "Skills",
  "Certifications",
];

// "2021-06" -> "Jun 2021"
const formatMonth = (value) => {
  if (!value) return "";

  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) return value;

  const date = new Date(Number(match[1]), Number(match[2]) - 1, 1);

  return date.toLocaleString("en-US", { month: "short", year: "numeric" });
};

// start + end -> "Jun 2021 – Sep 2021"
const formatRange = (start, end) => {
  const from = formatMonth(start);
  const to = formatMonth(end);

  if (!from) return to;

  return `${from} – ${to || "Present"}`;
};

// Multi-line text -> clean bullet lines
const toLines = (text = "") =>
  text
    .split(/\r?\n/)
    .map((line) => line.replace(/^[•●\-]\s*/, "").trim())
    .filter(Boolean);

// https://linkedin.com/in/x/ -> linkedin.com/in/x
const cleanUrl = (url = "") =>
  url.replace(/^https?:\/\//, "").replace(/\/$/, "");

// ---------- Shared pieces ----------
// Pagination needs: .resume-section, .resume-section-title,
// and every other direct child of the section = one "item" that can move to the next page.
const Section = ({ title, children }) => (
  <section className="resume-section t3-section">
    <h3 className="resume-section-title t3-section-title">{title}</h3>
    {children}
  </section>
);

const Bullets = ({ text }) => {
  const lines = toLines(text);

  if (lines.length === 0) return null;

  return (
    <ul className="t3-bullets">
      {lines.map((line, index) => (
        <li key={index}>{line}</li>
      ))}
    </ul>
  );
};

const TemplateThree = ({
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

  const skillList = typeof skills === "string" ? toLines(skills) : [];

  // ---------- Header ----------
  const renderPersonalInfo = () => {
    const contactDetails = [
      personalInfo.location,
      personalInfo.phone ? `P: ${personalInfo.phone}` : "",
      personalInfo.email,
    ].filter(Boolean);

    const links = [
      personalInfo.linkedin,
      personalInfo.portfolio,
      personalInfo.github,
    ].filter(Boolean);

    const allItems = [
      ...contactDetails.map((text) => ({ text })),
      ...links.map((url) => ({ text: cleanUrl(url), url })),
    ];

    return (
      <header className="t3-header">
        <h1 className="t3-name">{personalInfo.fullName || "Your Name"}</h1>

        {personalInfo.professionalTitle && (
          <div className="t3-contact">{personalInfo.professionalTitle}</div>
        )}

        {allItems.length > 0 && (
          <div className="t3-contact">
            {allItems.map((item, index) => (
              <React.Fragment key={index}>
                {index > 0 && <span className="t3-sep">|</span>}
                {item.url ? (
                  <a href={item.url} target="_blank" rel="noreferrer">
                    {item.text}
                  </a>
                ) : (
                  <span>{item.text}</span>
                )}
              </React.Fragment>
            ))}
          </div>
        )}
      </header>
    );
  };

  // ---------- Summary ----------
  const renderSummary = () => {
    if (!summary?.trim()) return null;

    return (
      <Section title="Summary">
        <p className="t3-text">{summary}</p>
      </Section>
    );
  };

  // ---------- Education ----------
  const renderEducation = () => {
    if (validEducation.length === 0) return null;

    return (
      <Section title="Education">
        {validEducation.map((item, index) => {
          const years = [item.startYear, item.endYear]
            .filter(Boolean)
            .join(" - ");

          return (
            <div className="t3-entry" key={item.id || index}>
              <div className="t3-row">
                <span className="t3-org">{item.institution}</span>
                <span>{item.location}</span>
              </div>

              {(item.degree || years) && (
                <div className="t3-row">
                  <span className="t3-muted">{item.degree}</span>
                  <span>{years}</span>
                </div>
              )}

              {item.grade && <div className="t3-line">{item.grade}</div>}
            </div>
          );
        })}
      </Section>
    );
  };

  // ---------- Work Experience ----------
  const renderWorkExperience = () => {
    if (validExperience.length === 0) return null;

    return (
      <Section title="Work Experience">
        {validExperience.map((item, index) => (
          <div className="t3-entry" key={item.id || index}>
            <div className="t3-row">
              <span className="t3-org">{item.company}</span>
              <span>{item.location}</span>
            </div>

            {(item.jobTitle || item.startDate || item.endDate) && (
              <div className="t3-row">
                <span>{item.jobTitle}</span>
                <span>{formatRange(item.startDate, item.endDate)}</span>
              </div>
            )}

            <Bullets text={item.responsibilities} />
          </div>
        ))}
      </Section>
    );
  };

  // ---------- Projects ----------
  const renderProjects = () => {
    if (validProjects.length === 0) return null;

    return (
      <Section title="Projects">
        {validProjects.map((project, index) => (
          <div className="t3-entry" key={project.id || index}>
            <div className="t3-row">
              <span className="t3-org t3-org--dark">
                {project.projectName}
              </span>

              {(project.githubUrl || project.liveDemoUrl) && (
                <span>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub
                    </a>
                  )}
                  {project.githubUrl && project.liveDemoUrl && (
                    <span className="t3-link-sep">|</span>
                  )}
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo
                    </a>
                  )}
                </span>
              )}
            </div>

            {project.technologies && (
              <div className="t3-line">
                <strong>Technologies:</strong> {project.technologies}
              </div>
            )}

            <Bullets text={project.description} />
          </div>
        ))}
      </Section>
    );
  };

  // ---------- Skills ----------
  const renderSkills = () => {
    if (skillList.length === 0) return null;

    return (
      <Section title="Skills">
        <p className="t3-text">
          <strong>Technical Skills:</strong> {skillList.join(", ")}
        </p>
      </Section>
    );
  };

  // ---------- Certifications ----------
  const renderCertifications = () => {
    if (validCertifications.length === 0) return null;

    return (
      <Section title="Certifications">
        {validCertifications.map((item, index) => (
          <div className="t3-entry" key={item.id || index}>
            <div className="t3-row">
              <span className="t3-org t3-org--dark">{item.certificateName}</span>
              <span>{item.issueDate}</span>
            </div>

            {item.issuingOrganization && (
              <div className="t3-line">{item.issuingOrganization}</div>
            )}

            {item.credentialUrl && (
              <div className="t3-line">
                <a href={item.credentialUrl} target="_blank" rel="noreferrer">
                  View Credential
                </a>
              </div>
            )}
          </div>
        ))}
      </Section>
    );
  };

  // ---------- Custom sections (Internships, Achievements, Languages, ...) ----------
  const renderCustomSection = (section) => {
    const data = customSectionData[section] || {};

    if (!data.title && !data.description) return null;

    // Languages -> one inline line, like "Languages: Fluent in French, English"
    if (section === "Languages") {
      return (
        <Section title="Languages">
          <p className="t3-text">
            {data.title && <strong>{data.title}: </strong>}
            {toLines(data.description).join(", ")}
          </p>
        </Section>
      );
    }

    return (
      <Section title={section}>
        <div className="t3-entry">
          {data.title && (
            <div className="t3-row">
              <span className="t3-org t3-org--dark">{data.title}</span>
            </div>
          )}

          <Bullets text={data.description} />
        </div>
      </Section>
    );
  };

  const sectionRenderers = {
    "Personal Info": renderPersonalInfo,
    Summary: renderSummary,
    Education: renderEducation,
    "Work Experience": renderWorkExperience,
    Projects: renderProjects,
    Skills: renderSkills,
    Certifications: renderCertifications,
  };

  return (
    <div className="resume-template template-three">
      {sectionOrder.map((section) => {
        const renderer = sectionRenderers[section];

        if (renderer) {
          return <React.Fragment key={section}>{renderer()}</React.Fragment>;
        }

        if (customSections.includes(section)) {
          return (
            <React.Fragment key={section}>
              {renderCustomSection(section)}
            </React.Fragment>
          );
        }

        return null;
      })}
    </div>
  );
};

export default TemplateThree;