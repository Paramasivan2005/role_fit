import React from "react";
import "./TemplateSix.css";

const DEFAULT_SECTION_ORDER = [
  "Personal Info",
  "Summary",
  "Work Experience",
  "Volunteer Experience",
  "Projects",
  "Skills",
  "Education",
  "Certifications",
];

// Sections not listed here go to the sidebar
const MAIN_SECTIONS = [
  "Work Experience",
  "Volunteer Experience",
  "Internships",
  "Projects",
  "Publications",
];

const CUSTOM_TITLES = {
  "Volunteer Experience": "Volunteering Activities and Extracurriculars",
};

// "2015-01" -> "01/2015"
const formatDate = (value = "") => value.replace(/^(\d{4})-(\d{2})$/, "$2/$1");

const formatRange = (start, end) => {
  if (!start) return formatDate(end);
  return `${formatDate(start)} – ${formatDate(end) || "Present"}`;
};

const toLines = (text = "") =>
  text
    .split(/\r?\n/)
    .map((line) => line.replace(/^[•●\-]\s*/, "").trim())
    .filter(Boolean);

const cleanUrl = (url = "") =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// A skills line ending with ":" starts a new group, e.g. "Tools:"
const groupSkills = (lines) =>
  lines.reduce((groups, line) => {
    if (line.endsWith(":")) groups.push({ label: line, items: [] });
    else if (groups.length) groups[groups.length - 1].items.push(line);
    else groups.push({ label: "", items: [line] });
    return groups;
  }, []);

// Each direct child (except the title) is one item for pagination
const Section = ({ title, children }) => (
  <section className="resume-section t6-section">
    <h3 className="resume-section-title t6-section-title">{title}</h3>
    {children}
  </section>
);

const Bullets = ({ text }) => {
  const lines = toLines(text);
  if (lines.length === 0) return null;

  return (
    <ul className="t6-bullets">
      {lines.map((line, i) => (
        <li key={i}>{line}</li>
      ))}
    </ul>
  );
};

const TemplateSix = ({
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

  const showPersonal = sectionOrder.includes("Personal Info");
  const showSummary = sectionOrder.includes("Summary") && summary?.trim();
  const { location, phone, email, linkedin, portfolio, github } = personalInfo;

  const contacts = [
    location && { text: location },
    phone && { text: phone },
    email && { text: email, url: `mailto:${email}` },
    ...[linkedin, portfolio, github].map(
      (url) => url && { text: cleanUrl(url), url },
    ),
  ].filter(Boolean);

  const renderWorkExperience = () => {
    const valid = workExperience.filter(
      (item) => item.company || item.jobTitle || item.responsibilities,
    );
    if (valid.length === 0) return null;

    return (
      <Section title="Work Experience">
        {valid.map((item) => (
          <div className="t6-entry" key={item.id}>
            <div className="t6-org">
              {[item.company, item.location].filter(Boolean).join(", ")}
            </div>
            <div className="t6-row">
              <span>{item.jobTitle}</span>
              <span className="t6-date">
                {formatRange(item.startDate, item.endDate)}
              </span>
            </div>
            <Bullets text={item.responsibilities} />
          </div>
        ))}
      </Section>
    );
  };

  const renderProjects = () => {
    const valid = projects.filter(
      (item) => item.projectName || item.description || item.technologies,
    );
    if (valid.length === 0) return null;

    return (
      <Section title="Projects">
        {valid.map((item) => (
          <div className="t6-entry" key={item.id}>
            <div className="t6-row">
              <span className="t6-org">{item.projectName}</span>
              <span className="t6-date">{item.date}</span>
            </div>
            {item.technologies && <div>{item.technologies}</div>}
            <Bullets text={item.description} />
            {(item.githubUrl || item.liveDemoUrl) && (
              <div>
                {item.githubUrl && <a href={item.githubUrl}>GitHub</a>}
                {item.githubUrl && item.liveDemoUrl && " | "}
                {item.liveDemoUrl && <a href={item.liveDemoUrl}>Live Demo</a>}
              </div>
            )}
          </div>
        ))}
      </Section>
    );
  };

  const renderSkills = () => {
    const lines = typeof skills === "string" ? toLines(skills) : [];
    if (lines.length === 0) return null;

    return (
      <Section title="Skills">
        {groupSkills(lines).map((group, index) => (
          <div className="t6-group" key={index}>
            {group.label && <div className="t6-group-label">{group.label}</div>}
            <ul className="t6-list">
              {group.items.map((skill, i) => (
                <li key={i}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </Section>
    );
  };

  const renderEducation = () => {
    const valid = education.filter(
      (item) => item.institution || item.degree || item.grade,
    );
    if (valid.length === 0) return null;

    return (
      <Section title="Education">
        {valid.map((item) => (
          <div className="t6-edu" key={item.id}>
            <div className="t6-edu-main">{item.institution}</div>
            <div className="t6-edu-main">{item.degree}</div>
            <div>
              {[
                item.location,
                [item.startYear, item.endYear].filter(Boolean).join(" – "),
              ]
                .filter(Boolean)
                .join(" — ")}
            </div>
            {item.grade && <div className="t6-awards">{item.grade}</div>}
          </div>
        ))}
      </Section>
    );
  };

  const renderCertifications = () => {
    const valid = certifications.filter(
      (item) =>
        item.certificateName || item.issuingOrganization || item.issueDate,
    );
    if (valid.length === 0) return null;

    return (
      <Section title="Other">
        <ul className="t6-list">
          {valid.map((item) => (
            <li key={item.id}>
              {item.credentialUrl ? (
                <a href={item.credentialUrl}>{item.certificateName}</a>
              ) : (
                item.certificateName
              )}
              {item.issuingOrganization && `, ${item.issuingOrganization}`}
              {item.issueDate && ` (${item.issueDate})`}
            </li>
          ))}
        </ul>
      </Section>
    );
  };

  const renderCustomSection = (section, isMain) => {
    const data = customSectionData[section] || {};
    if (!data.title && !data.description) return null;

    return (
      <Section title={CUSTOM_TITLES[section] || section}>
        <div className="t6-entry">
          {data.title && <div className="t6-org">{data.title}</div>}
          {isMain ? (
            <Bullets text={data.description} />
          ) : (
            <ul className="t6-list">
              {toLines(data.description).map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          )}
        </div>
      </Section>
    );
  };

  const renderers = {
    "Work Experience": renderWorkExperience,
    Projects: renderProjects,
    Skills: renderSkills,
    Education: renderEducation,
    Certifications: renderCertifications,
  };

  const main = [];
  const side = [];

  sectionOrder.forEach((section) => {
    const isMain = MAIN_SECTIONS.includes(section);
    let node = null;

    if (renderers[section]) node = renderers[section]();
    else if (customSections.includes(section))
      node = renderCustomSection(section, isMain);

    if (node) {
      (isMain ? main : side).push(
        <React.Fragment key={section}>{node}</React.Fragment>,
      );
    }
  });

  return (
    <div className="resume-template template-six">
      <div className="resume-columns t6-columns">
        <div className="resume-col t6-col t6-col-main" data-col="main">
          {(showPersonal || showSummary) && (
            <header className="t6-header">
              {showPersonal && (
                <>
                  <h1 className="t6-name">
                    {personalInfo.fullName || "First Last"}
                  </h1>
                  <h2 className="t6-title">{personalInfo.professionalTitle}</h2>
                </>
              )}
              {showSummary && <p className="t6-summary">{summary}</p>}
            </header>
          )}
          {main}
        </div>

        <div className="resume-col t6-col t6-col-side" data-col="side">
          {showPersonal && contacts.length > 0 && (
            <Section title="Contact">
              <ul className="t6-list">
                {contacts.map((item, i) => (
                  <li key={i}>
                    {item.url ? <a href={item.url}>{item.text}</a> : item.text}
                  </li>
                ))}
              </ul>
            </Section>
          )}
          {side}
        </div>
      </div>
    </div>
  );
};

export default TemplateSix;
