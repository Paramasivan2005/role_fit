import React from "react";

const TemplateOneCertifications = ({ certifications = [] }) => {
  const validCertifications = certifications.filter(
    (item) =>
      item.certificateName || item.issuingOrganization || item.issueDate,
  );

  if (validCertifications.length === 0) return null;

  return (
    <section className="resume-section">
      <h2>Certifications</h2>

      {validCertifications.map((item, index) => (
        <div className="resume-item" key={item.id || index}>
          <h3>{item.certificateName}</h3>

          {item.issuingOrganization && <p>{item.issuingOrganization}</p>}

          {item.issueDate && <p>Issued: {item.issueDate}</p>}

          {item.credentialUrl && (
            <p>
              <a href={item.credentialUrl} target="_blank" rel="noreferrer">
                View Credential
              </a>
            </p>
          )}
        </div>
      ))}
    </section>
  );
};

export default TemplateOneCertifications;
