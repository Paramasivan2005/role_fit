import React from "react";
import "./TemplateFour.css";

const DEFAULT_SECTION_ORDER = [
  "Personal Info",
  "Summary",
  "Work Experience",
  "Projects",
  "Education",
  "Skills",
  "Certifications",
];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// "2018-06" -> "Jun 2018"
const formatMonth = (value = "") => {
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  return match ? `${MONTHS[Number(match[2]) - 1]} ${match[1]}` : value;
};

const formatRange = (start, end) => {
  if (!start) return formatMonth(end);
  return `${formatMonth(start)} – ${formatMonth(end) || "Present"}`;
};

const toLines = (text = "") =>
  text
    .split(/\r?\n/)
    .map((line) => line.replace(/^[•●\-]\s*/, "").trim())
    .filter(Boolean);

const cleanUrl = (url = "") =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// Consecutive entries with the same company + location share one company heading
const groupByCompany = (items) =>
  items.reduce((groups, item) => {
    const key = `${item.company}|${item.location}`.trim().toLowerCase();
    const last = groups[groups.length - 1];

    if (item.company && last?.key === key) last.roles.push(item);
    else groups.push({ key, roles: [item] });

    return groups;
  }, []);

// Earliest start to latest end; an empty end date means "Present"
const groupRange = (roles) => {
  const starts = roles
    .map((r) => r.startDate)
    .filter(Boolean)
    .sort();
  const isCurrent = roles.some((r) => r.startDate && !r.endDate);
  const ends = roles
    .map((r) => r.endDate)
    .filter(Boolean)
    .sort();

  return formatRange(starts[0], isCurrent ? "" : ends[ends.length - 1]);
};

// Each direct child (except the title) is one item for pagination
const Section = ({ title, children }) => (
  <section className="resume-section t4-section">
    <h3 className="resume-section-title t4-section-title">{title}</h3>
    {children}
  </section>
);

const Bullets = ({ text }) => {
  const lines = toLines(text);
  if (lines.length === 0) return null;

  return (
    <ul className="t4-bullets">
      {lines.map((line, i) => (
        <li key={i}>{line}</li>
      ))}
    </ul>
  );
};

const Links = ({ items }) =>
  items
    .filter(([, url]) => url)
    .map(([label, url], i) => (
      <React.Fragment key={label}>
        {i > 0 && " | "}
        <a href={url} target="_blank" rel="noreferrer">
          {label}
        </a>
      </React.Fragment>
    ));

const TemplateFour = ({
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
    const { fullName, location, phone, email, linkedin, portfolio, github } =
      personalInfo;

    const contacts = [
      ...[location, phone, email].filter(Boolean).map((text) => ({ text })),
      ...[linkedin, portfolio, github]
        .filter(Boolean)
        .map((url) => ({ text: cleanUrl(url), url })),
    ];

    return (
      <header className="t4-header">
        <h1 className="t4-name">{fullName || "First Last"}</h1>
        <div className="t4-contact">
          {contacts.map((item, i) => (
            <React.Fragment key={i}>
              {i > 0 && " • "}
              {item.url ? (
                <a href={item.url} target="_blank" rel="noreferrer">
                  {item.text}
                </a>
              ) : (
                item.text
              )}
            </React.Fragment>
          ))}
        </div>
      </header>
    );
  };

  const renderSummary = () =>
    summary?.trim() ? (
      <Section title="Summary">
        <p>{summary}</p>
      </Section>
    ) : null;

  const renderWorkExperience = () => {
    const valid = workExperience.filter(
      (item) => item.company || item.jobTitle || item.responsibilities,
    );
    if (valid.length === 0) return null;

    return (
      <Section title="Professional Experience">
        {groupByCompany(valid).flatMap(({ roles }) =>
          roles.map((role, i) => (
            <div
              key={role.id}
              className={`t4-entry${i > 0 ? " t4-entry--continued" : ""}`}
            >
              {i === 0 && (
                <div className="t4-row">
                  <span>
                    <strong>{role.company}</strong>
                    {role.location && `, ${role.location}`}
                  </span>
                  <span className="t4-date">{groupRange(roles)}</span>
                </div>
              )}

              <div>
                <strong>{role.jobTitle}</strong>
                {roles.length > 1 &&
                  (role.startDate || role.endDate) &&
                  ` (${formatRange(role.startDate, role.endDate)})`}
              </div>

              <Bullets text={role.responsibilities} />
            </div>
          )),
        )}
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
          <div className="t4-entry" key={item.id}>
            <div className="t4-row">
              <span>
                <strong>
                  {item.institution}
                  {item.location && ","}
                </strong>{" "}
                <span className="t4-small">{item.location}</span>
              </span>
              <span className="t4-date">
                {[item.startYear, item.endYear].filter(Boolean).join(" – ")}
              </span>
            </div>
            {item.degree && <div>{item.degree}</div>}
            {item.grade && <div>{item.grade}</div>}
          </div>
        ))}
      </Section>
    );
  };

  const renderSkills = () => {
    const list = typeof skills === "string" ? toLines(skills) : [];
    if (list.length === 0) return null;

    return (
      <Section title="Skills">
        <ul
          className="t4-skills"
          style={{
            gridTemplateRows: `repeat(${Math.ceil(list.length / 4)}, auto)`,
          }}
        >
          {list.map((skill, i) => (
            <li key={i}>{skill}</li>
          ))}
        </ul>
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
          <div className="t4-entry" key={item.id}>
            <div className="t4-row">
              <strong>{item.projectName}</strong>
              <span className="t4-date">
                <Links
                  items={[
                    ["GitHub", item.githubUrl],
                    ["Live Demo", item.liveDemoUrl],
                  ]}
                />
              </span>
            </div>
            {item.technologies && <div>{item.technologies}</div>}
            <Bullets text={item.description} />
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
          <div className="t4-entry" key={item.id}>
            <div className="t4-row">
              <span>
                <strong>{item.certificateName}</strong>
                {item.issuingOrganization && `, ${item.issuingOrganization}`}
              </span>
              <span className="t4-date">{item.issueDate}</span>
            </div>
            <Links items={[["View Credential", item.credentialUrl]]} />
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
        <div className="t4-entry">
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
    Education: renderEducation,
    Skills: renderSkills,
    Projects: renderProjects,
    Certifications: renderCertifications,
  };

  return (
    <div className="resume-template template-four">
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

export default TemplateFour;
