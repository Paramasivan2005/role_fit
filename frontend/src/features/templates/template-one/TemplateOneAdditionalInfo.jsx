import React from "react";

const TemplateOneAdditionalInfo = ({
  customSections = [],
  customSectionData = {},
}) => {
  if (customSections.length === 0) return null;

  return (
    <>
      {customSections.map((section, index) => {
        const sectionData = customSectionData[section] || {};

        if (!sectionData.title && !sectionData.description) {
          return null;
        }

        return (
          <section className="resume-section" key={section || index}>
            <h2>{section}</h2>

            {sectionData.title && (
              <div className="resume-item">
                <h3>{sectionData.title}</h3>
              </div>
            )}

            {sectionData.description && (
              <p className="resume-additional-info">
                {sectionData.description}
              </p>
            )}
          </section>
        );
      })}
    </>
  );
};

export default TemplateOneAdditionalInfo;
