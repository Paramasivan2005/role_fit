import React from "react";

const PersonalInfoForm = ({ personalInfo = {}, onFieldChange }) => {
  const fields = [
    {
      name: "fullName",
      label: "Full Name",
      placeholder: "Enter your full name",
      type: "text",
    },
    {
      name: "professionalTitle",
      label: "Professional Title",
      placeholder: "e.g. Full Stack Developer",
      type: "text",
    },
    {
      name: "email",
      label: "Email",
      placeholder: "Enter your email",
      type: "email",
    },
    {
      name: "phone",
      label: "Phone",
      placeholder: "Enter your phone number",
      type: "tel",
    },
    {
      name: "location",
      label: "Location",
      placeholder: "e.g. Tamil Nadu, India",
      type: "text",
    },
    {
      name: "linkedin",
      label: "LinkedIn",
      placeholder: "Enter your LinkedIn URL",
      type: "url",
    },
    {
      name: "portfolio",
      label: "Portfolio",
      placeholder: "Enter your portfolio URL",
      type: "url",
    },
    {
      name: "github",
      label: "GitHub",
      placeholder: "Enter your GitHub URL",
      type: "url",
    },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-gray-800">
          Personal Information
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          Enter your basic contact and professional details.
        </p>
      </div>

      {fields.map((field) => (
        <div key={field.name}>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {field.label}
          </label>

          <input
            type={field.type}
            value={personalInfo[field.name] ?? ""}
            onChange={(event) =>
              onFieldChange(field.name, event.target.value)
            }
            placeholder={field.placeholder}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      ))}
    </div>
  );
};

export default PersonalInfoForm;