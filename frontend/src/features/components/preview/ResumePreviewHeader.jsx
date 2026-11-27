import React from "react";

const ResumePreviewHeader = ({ personalInfo }) => {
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

  return (
    <div className="text-center border-b border-gray-300 pb-5 mb-6">
      <h1 className="text-2xl font-bold text-gray-900">
        {fullName || "Your Name"}
      </h1>

      <p className="text-sm text-gray-600 mt-1">
        {professionalTitle || "Your Professional Title"}
      </p>

      <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs text-gray-600 mt-3">
        {email && <span>{email}</span>}
        {phone && <span>{phone}</span>}
        {location && <span>{location}</span>}
      </div>

      <div className="flex flex-wrap justify-center gap-3 text-xs text-blue-600 mt-2">
        {linkedin && (
          <a href={linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        )}

        {portfolio && (
          <a href={portfolio} target="_blank" rel="noreferrer">
            Portfolio
          </a>
        )}

        {github && (
          <a href={github} target="_blank" rel="noreferrer">
            Github
          </a>
        )}
      </div>
    </div>
  );
};

export default ResumePreviewHeader;
