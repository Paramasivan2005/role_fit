import React from "react";

const CertificationsPreview = ({ certifications = [] }) => {
  const filledCertifications = certifications.filter(
    (item) =>
      item.certificateName ||
      item.issuingOrganization ||
      item.issueDate ||
      item.credentialUrl
  );

  if (filledCertifications.length === 0) return null;

  return (
    <section className="mb-6">
      <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-1 mb-3">
        Certifications
      </h2>

      <div className="space-y-3">
        {filledCertifications.map((item) => (
          <div key={item.id}>
            {item.certificateName && (
              <h3 className="text-sm font-semibold text-gray-800">
                {item.certificateName}
              </h3>
            )}

            <div className="flex flex-wrap justify-between gap-2">
              {item.issuingOrganization && (
                <p className="text-sm text-gray-700">
                  {item.issuingOrganization}
                </p>
              )}

              {item.issueDate && (
                <p className="text-xs text-gray-600">
                  {item.issueDate}
                </p>
              )}
            </div>

            {item.credentialUrl && (
              <p className="text-xs text-blue-600 break-all">
                {item.credentialUrl}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default CertificationsPreview;
