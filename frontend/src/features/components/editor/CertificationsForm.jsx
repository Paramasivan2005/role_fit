import React from "react";

const CertificationsForm = ({
  certifications = [],
  onCertificationChange,
  onAddCertification,
  onRemoveCertification,
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-800">
          Certifications
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Add your professional certifications and credentials.
        </p>
      </div>

      {certifications.map((item, index) => (
        <div
          key={item.id}
          className="border border-gray-200 rounded-xl p-5 space-y-4"
        >
          <div className="flex justify-between items-center">
            <h4 className="font-medium text-gray-800">
              Certification {index + 1}
            </h4>

            <button
              type="button"
              onClick={() => onRemoveCertification(index)}
              className="text-sm text-red-500 hover:text-red-700"
            >
              Remove
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Certificate Name
            </label>
            <input
              type="text"
              value={item.certificateName}
              onChange={(e) =>
                onCertificationChange(
                  index,
                  "certificateName",
                  e.target.value
                )
              }
              placeholder="e.g. AWS Cloud Practitioner"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Issuing Organization
            </label>
            <input
              type="text"
              value={item.issuingOrganization}
              onChange={(e) =>
                onCertificationChange(
                  index,
                  "issuingOrganization",
                  e.target.value
                )
              }
              placeholder="e.g. Amazon Web Services"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Issue Date
            </label>
            <input
              type="date"
              value={item.issueDate}
              onChange={(e) =>
                onCertificationChange(index, "issueDate", e.target.value)
              }
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Credential URL
            </label>
            <input
              type="url"
              value={item.credentialUrl}
              onChange={(e) =>
                onCertificationChange(
                  index,
                  "credentialUrl",
                  e.target.value
                )
              }
              placeholder="https://example.com/credential"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm"
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={onAddCertification}
        className="px-4 py-2 border border-blue-500 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-50"
      >
        + Add Certification
      </button>
    </div>
  );
};

export default CertificationsForm;
