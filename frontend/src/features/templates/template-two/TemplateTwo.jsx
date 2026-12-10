import React from "react";
import "./TemplateTwo.css";

const DEFAULT_SECTION_ORDER = [
  "Personal Info",
  "Summary",
  "Skills",
  "Projects",
  "Education",
  "Work Experience",
  "Certifications",
];

// Which column each section goes into. Anything not listed (custom sections) goes to the sidebar.
const MAIN_COLUMN_SECTIONS = ["Work Experience", "Projects"];

// Heading text shown in the resume (CSS makes it uppercase)
const SECTION_TITLES = {
  Skills: "Skills",
  Projects: "Projects",
  Education: "Education",
  "Work Experience": "Experience",
  Certifications: "Certifications",
};

// "2020-01" -> "January 2020"
const formatMonth = (value) => {
  if (!value) return "";

  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) return value;

  const date = new Date(Number(match[1]), Number(match[2]) - 1, 1);

  return date.toLocaleString("en-US", { month: "long", year: "numeric" });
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

const TemplateTwo = ({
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

  // ---------- Section wrapper ----------
  // Pagination needs: .resume-section, .resume-section-title,
  // and every other direct child of the section = one "item" that can move to the next page.
  const Section = ({ title, children }) => (
    <section className="resume-section t2-section">
      <h3 className="resume-section-title t2-section-title">{title}</h3>
      {children}
    </section>
  );

  // ---------- Header (first page only) ----------
  const showPersonalInfo = sectionOrder.includes("Personal Info");
  const showSummary = sectionOrder.includes("Summary") && summary?.trim();

  const renderHeader = () => {
    if (!showPersonalInfo && !showSummary) return null;

    return (
      <header className="resume-header t2-header">
        <div className="t2-header-main">
          {showPersonalInfo && (
            <>
              <h1 className="t2-name">
                {personalInfo.fullName || "Your Name"}
              </h1>
              {personalInfo.professionalTitle && (
                <h2 className="t2-title">{personalInfo.professionalTitle}</h2>
              )}
            </>
          )}

          {showSummary && <p className="t2-summary">{summary}</p>}
        </div>

        {showPersonalInfo && (
          <div className="t2-contact">
            {personalInfo.location && <div>{personalInfo.location}</div>}
            {personalInfo.phone && <div>{personalInfo.phone}</div>}
            {personalInfo.email && (
              <div>
                <a className="t2-email" href={`mailto:${personalInfo.email}`}>
                  {personalInfo.email}
                </a>
              </div>
            )}
            {personalInfo.linkedin && (
              <div>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  {cleanUrl(personalInfo.linkedin)}
                </a>
              </div>
            )}
            {personalInfo.portfolio && (
              <div>
                <a
                  href={personalInfo.portfolio}
                  target="_blank"
                  rel="noreferrer"
                >
                  {cleanUrl(personalInfo.portfolio)}
                </a>
              </div>
            )}
            {personalInfo.github && (
              <div>
                <a href={personalInfo.github} target="_blank" rel="noreferrer">
                  {cleanUrl(personalInfo.github)}
                </a>
              </div>
            )}
          </div>
        )}
      </header>
    );
  };

  // ---------- Main column sections ----------
  const renderWorkExperience = () => {
    if (validExperience.length === 0) return null;

    return (
      <Section title={SECTION_TITLES["Work Experience"]}>
        {validExperience.map((item, index) => {
          const start = formatMonth(item.startDate);
          const end = formatMonth(item.endDate);
          const dateText = start ? `${start} - ${end || "Present"}` : end;

          return (
            <div className="t2-entry" key={item.id || index}>
              <div className="t2-entry-title">
                <strong>{item.company}</strong>
                {item.company && item.location && ", "}
                {item.location && (
                  <span className="t2-regular">{item.location}</span>
                )}
              </div>

              {item.jobTitle && <div className="t2-role">{item.jobTitle}</div>}

              {dateText && <div className="t2-date">{dateText}</div>}

              {item.responsibilities && (
                <ul className="t2-bullets">
                  {toLines(item.responsibilities).map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </Section>
    );
  };

  const renderProjects = () => {
    if (validProjects.length === 0) return null;

    return (
      <Section title={SECTION_TITLES.Projects}>
        {validProjects.map((project, index) => (
          <div className="t2-entry" key={project.id || index}>
            <div className="t2-entry-title">
              <strong>{project.projectName}</strong>
            </div>

            {project.technologies && (
              <div className="t2-date">{project.technologies}</div>
            )}

            {project.description && (
              <ul className="t2-bullets">
                {toLines(project.description).map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            )}

            {(project.githubUrl || project.liveDemoUrl) && (
              <div className="t2-links">
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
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
              </div>
            )}
          </div>
        ))}
      </Section>
    );
  };

  // ---------- Sidebar sections ----------
  const renderSkills = () => {
    if (skillList.length === 0) return null;

    return (
      <Section title={SECTION_TITLES.Skills}>
        {skillList.map((skill, index) => (
          <div className="t2-skill" key={index}>
            {skill}
          </div>
        ))}
      </Section>
    );
  };

  const renderEducation = () => {
    if (validEducation.length === 0) return null;

    return (
      <Section title={SECTION_TITLES.Education}>
        {validEducation.map((item, index) => (
          <div className="t2-entry" key={item.id || index}>
            {item.institution && (
              <div className="t2-entry-title">
                <strong>{item.institution}</strong>
              </div>
            )}

            {item.degree && <div className="t2-edu-degree">{item.degree}</div>}

            {(item.startYear || item.endYear) && (
              <div className="t2-date">
                {item.startYear}
                {item.startYear && item.endYear && " - "}
                {item.endYear}
              </div>
            )}

            {item.location && <div className="t2-muted">{item.location}</div>}

            {item.grade && <div className="t2-muted">Grade: {item.grade}</div>}
          </div>
        ))}
      </Section>
    );
  };

  const renderCertifications = () => {
    if (validCertifications.length === 0) return null;

    return (
      <Section title={SECTION_TITLES.Certifications}>
        {validCertifications.map((item, index) => (
          <div className="t2-entry" key={item.id || index}>
            {item.certificateName && (
              <div className="t2-edu-degree">
                <strong>{item.certificateName}</strong>
              </div>
            )}

            {item.issuingOrganization && (
              <div className="t2-muted">{item.issuingOrganization}</div>
            )}

            {item.issueDate && <div className="t2-muted">{item.issueDate}</div>}

            {item.credentialUrl && (
              <div className="t2-links">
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

  const renderCustomSection = (section) => {
    const data = customSectionData[section] || {};

    if (!data.title && !data.description) return null;

    return (
      <Section title={section}>
        {data.title && (
          <div className="t2-entry">
            <div className="t2-muted">
              <strong>{data.title}</strong>
            </div>
          </div>
        )}

        {data.description && (
          <ul className="t2-bullets t2-bullets--side">
            {toLines(data.description).map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        )}
      </Section>
    );
  };

  const sectionRenderers = {
    Skills: renderSkills,
    Projects: renderProjects,
    Education: renderEducation,
    "Work Experience": renderWorkExperience,
    Certifications: renderCertifications,
  };

  // Split sections into 2 columns while keeping the user's chosen order
  const mainColumn = [];
  const sideColumn = [];

  sectionOrder.forEach((section) => {
    if (section === "Personal Info" || section === "Summary") return;

    let node = null;

    if (sectionRenderers[section]) {
      node = sectionRenderers[section]();
    } else if (customSections.includes(section)) {
      node = renderCustomSection(section);
    }

    if (!node) return;

    const target = MAIN_COLUMN_SECTIONS.includes(section)
      ? mainColumn
      : sideColumn;

    target.push(<React.Fragment key={section}>{node}</React.Fragment>);
  });

  return (
    <div className="resume-template template-two">
      {renderHeader()}

      {/* Pagination fills each data-col independently */}
      <div className="resume-columns t2-columns">
        <div className="resume-col t2-col t2-col-main" data-col="main">
          {mainColumn}
        </div>

        <div className="resume-col t2-col t2-col-side" data-col="side">
          {sideColumn}
        </div>
      </div>
    </div>
  );
};

export default TemplateTwo;
