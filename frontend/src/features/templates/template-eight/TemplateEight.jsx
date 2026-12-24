import React from "react";
import "./TemplateEight.css";

const DEFAULT_SECTION_ORDER = [
  "Personal Info",
  "Summary",
  "Work Experience",
  "Projects",
  "Education",
  "Skills",
  "Certifications",
];

// "2015-03" -> "2015" (this design shows years only)
const formatDate = (value = "") =>
  /^\d{4}-\d{2}$/.test(value) ? value.slice(0, 4) : value;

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

// Each direct child (except the title) is one item for pagination
const Section = ({ title, children }) => (
  <section className="resume-section t8-section">
    <h3 className="resume-section-title t8-section-title">{title}</h3>
    {children}
  </section>
);

const Bullets = ({ text }) => {
  const lines = toLines(text);
  if (lines.length === 0) return null;

  return (
    <ul className="t8-bullets">
      {lines.map((line, i) => (
        <li key={i}>{line}</li>
      ))}
    </ul>
  );
};

// "Languages: English, German" or "Tools:" starts a group; other lines join it
const groupSkills = (lines) =>
  lines.reduce((groups, line) => {
    const match = /^([^:]+):\s*(.*)$/.exec(line);

    if (match) {
      groups.push({ label: match[1], items: match[2] ? [match[2]] : [] });
    } else if (groups.length) {
      groups[groups.length - 1].items.push(line);
    } else {
      groups.push({ label: "Technical Skills", items: [line] });
    }
    return groups;
  }, []);

const TemplateEight = ({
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

  const renderPersonalInfo = () => {
    const { fullName, professionalTitle, location, phone, email } =
      personalInfo;
    const { linkedin, portfolio, github } = personalInfo;
    const contacts = [
      location,
      phone,
      email,
      ...[linkedin, portfolio, github].map((url) => url && cleanUrl(url)),
    ].filter(Boolean);

    return (
      <header className="t8-header">
        <h1 className="t8-name">{fullName || "First Last"}</h1>
        <h2 className="t8-title">{professionalTitle}</h2>
        <div className="t8-contact">{contacts.join("  •  ")}</div>
      </header>
    );
  };

  const renderSummary = () =>
    summary?.trim() ? <p className="t8-summary">{summary}</p> : null;

  const renderWorkExperience = () => {
    const valid = workExperience.filter(
      (item) => item.company || item.jobTitle || item.responsibilities,
    );
    if (valid.length === 0) return null;

    return (
      <Section title="Relevant Work Experience">
        {valid.map((item) => (
          <div className="t8-entry" key={item.id}>
            <div className="t8-row">
              <strong>
                {[item.company, item.location].filter(Boolean).join(", ")}
              </strong>
              <span className="t8-date">
                {formatRange(item.startDate, item.endDate)}
              </span>
            </div>
            <div className="t8-sub">{item.jobTitle}</div>
            <Bullets text={item.responsibilities} />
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
          <div className="t8-entry" key={item.id}>
            <div className="t8-row">
              <span>
                <strong>
                  {item.institution}
                  {item.location && ","}
                </strong>{" "}
                {item.location}
              </span>
              <span className="t8-date">
                {[item.startYear, item.endYear].filter(Boolean).join(" – ")}
              </span>
            </div>
            <div className="t8-sub">{item.degree}</div>
            {item.grade && <div>{item.grade}</div>}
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
        {groupSkills(lines).map((group, i) => (
          <p key={i}>
            <strong>{group.label}</strong>: {group.items.join(", ")}
          </p>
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
          <div className="t8-entry" key={item.id}>
            <div className="t8-row">
              <span className="t8-bold">{item.projectName}</span>
              <span className="t8-date">{item.date}</span>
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

  const renderCertifications = () => {
    const valid = certifications.filter(
      (item) =>
        item.certificateName || item.issuingOrganization || item.issueDate,
    );
    if (valid.length === 0) return null;

    return (
      <Section title="Certifications">
        {valid.map((item) => (
          <div className="t8-row" key={item.id}>
            <span>
              <strong>{item.certificateName}</strong>
              {item.issuingOrganization && `, ${item.issuingOrganization}`}
            </span>
            <span className="t8-date">{item.issueDate}</span>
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
        <div className="t8-entry">
          {data.title && <strong>{data.title}</strong>}
          <Bullets text={data.description} />
        </div>
      </Section>
    );
  };

  const renderers = {
    "Personal Info": renderPersonalInfo,
    Summary: renderSummary,
    "Work Experience": renderWorkExperience,
    Projects: renderProjects,
    Education: renderEducation,
    Skills: renderSkills,
    Certifications: renderCertifications,
  };

  return (
    <div className="resume-template template-eight">
      {sectionOrder.map((section) => {
        let node = null;

        if (renderers[section]) node = renderers[section]();
        else if (customSections.includes(section))
          node = renderCustomSection(section);

        return <React.Fragment key={section}>{node}</React.Fragment>;
      })}
    </div>
  );
};

export default TemplateEight;
