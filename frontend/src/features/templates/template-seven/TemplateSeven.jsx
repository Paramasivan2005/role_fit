import React from "react";
import "./TemplateSeven.css";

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
  <section className="resume-section t7-section">
    <h3 className="resume-section-title t7-section-title">{title}</h3>
    {children}
  </section>
);

const Bullets = ({ text }) => {
  const lines = toLines(text);
  if (lines.length === 0) return null;

  return (
    <ul className="t7-bullets">
      {lines.map((line, i) => (
        <li key={i}>{line}</li>
      ))}
    </ul>
  );
};

const TemplateSeven = ({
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

  // Jobs with responsibilities are shown in full.
  // Jobs without them become one line under "Previous Experience".
  const renderWorkExperience = () => {
    const valid = workExperience.filter(
      (item) => item.company || item.jobTitle || item.responsibilities,
    );
    const detailed = valid.filter((item) => item.responsibilities?.trim());
    const previous = valid.filter((item) => !item.responsibilities?.trim());

    if (valid.length === 0) return null;

    return (
      <>
        {detailed.length > 0 && (
          <Section title="Work Experience">
            {detailed.map((item) => (
              <div className="t7-entry" key={item.id}>
                <div className="t7-org">
                  <strong>
                    {item.company}
                    {item.location && ","}
                  </strong>{" "}
                  {item.location}
                </div>
                {item.companyDescription && (
                  <div className="t7-about">{item.companyDescription}</div>
                )}
                <div className="t7-row t7-role">
                  <span>{item.jobTitle}</span>
                  <span className="t7-date">
                    {formatRange(item.startDate, item.endDate)}
                  </span>
                </div>
                <Bullets text={item.responsibilities} />
              </div>
            ))}
          </Section>
        )}

        {previous.length > 0 && (
          <Section title="Previous Experience">
            {previous.map((item) => (
              <div className="t7-prev" key={item.id}>
                <span>
                  <strong>
                    {item.jobTitle}
                    {(item.company || item.location) && ","}
                  </strong>{" "}
                  {[item.company, item.location].filter(Boolean).join(", ")}
                </span>
                <span className="t7-date">
                  {formatRange(item.startDate, item.endDate)}
                </span>
              </div>
            ))}
          </Section>
        )}
      </>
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
          <div className="t7-entry" key={item.id}>
            <div className="t7-row">
              <span className="t7-org">{item.projectName}</span>
              <span className="t7-date">{item.date}</span>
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
          <div className="t7-group" key={index}>
            {group.label && <div className="t7-group-label">{group.label}</div>}
            <ul className="t7-list">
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
          <div className="t7-edu" key={item.id}>
            <div className="t7-edu-main">{item.institution}</div>
            <div className="t7-edu-main">{item.degree}</div>
            <div>
              {[
                item.location,
                [item.startYear, item.endYear].filter(Boolean).join(" – "),
              ]
                .filter(Boolean)
                .join(" — ")}
            </div>
            {item.grade && <div className="t7-awards">{item.grade}</div>}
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
        <ul className="t7-list">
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
        <div className="t7-entry">
          {data.title && <div className="t7-org">{data.title}</div>}
          {isMain ? (
            <Bullets text={data.description} />
          ) : (
            <ul className="t7-list">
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
    <div className="resume-template template-seven">
      <div className="resume-columns t7-columns">
        <div className="resume-col t7-col t7-col-main" data-col="main">
          {(showPersonal || showSummary) && (
            <header className="t7-header">
              {showPersonal && (
                <>
                  <h1 className="t7-name">
                    {personalInfo.fullName || "First Last"}
                  </h1>
                  <h2 className="t7-title">{personalInfo.professionalTitle}</h2>
                </>
              )}
              {showSummary && <p className="t7-summary">{summary}</p>}
            </header>
          )}
          {main}
        </div>

        <div className="resume-col t7-col t7-col-side" data-col="side">
          {showPersonal && contacts.length > 0 && (
            <Section title="Contact">
              <ul className="t7-list">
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

export default TemplateSeven;
