import React from "react";

const SectionNavigation = ({
  activeSection,
  onSectionChange,
  customSections = [],
}) => {
  const defaultSections = [
    "Personal Info",
    "Summary",
    "Skills",
    "Projects",
    "Education",
  ];

  const sections = [...defaultSections, ...customSections];

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {sections.map((section) => (
        <button
          key={section}
          type="button"
          onClick={() => onSectionChange(section)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
            activeSection === section
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          {section}
        </button>
      ))}
    </div>
  );
};

export default SectionNavigation;
