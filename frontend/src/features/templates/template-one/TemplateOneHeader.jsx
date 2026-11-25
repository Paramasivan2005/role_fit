import React from "react";

const TemplateOneHeader = ({ personalInfo = {} }) => {
  const {
    fullName,
    professionalTitle,
    email,
    phone,
    location,
    linkedin,
    portfolio,
    github,
  } = personalInfo;

  const contactDetails = [email, phone, location].filter(Boolean);

  const links = [
    { label: "LinkedIn", url: linkedin },
    { label: "Portfolio", url: portfolio },
    { label: "GitHub", url: github },
  ].filter((item) => item.url);

  return (
    <header className="resume-header">
      <h1>{fullName || "Your Name"}</h1>

      {professionalTitle && <p>{professionalTitle}</p>}

      <div className="resume-contact">
        {contactDetails.map((detail, index) => (
          <span key={index}>{detail}</span>
        ))}
      </div>

      {links.length > 0 && (
        <div className="resume-contact">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default TemplateOneHeader;
