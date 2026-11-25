import React from "react";
import TemplateOne from "./template-one/TemplateOne";
import ResumePreview from "./../components/preview/ResumePreview";

const TemplateRenderer = ({
  template,
  resumeData,
  customSections = [],
  customSectionData = {},
  sectionOrder,
}) => {
  const templateSlug = template?.slug?.trim().toLowerCase();

  if (templateSlug === "ios-developer") {
    return (
      <TemplateOne
        resumeData={resumeData}
        customSections={customSections}
        customSectionData={customSectionData}
        sectionOrder={sectionOrder}
      />
    );
  }

  return (
    <ResumePreview
      {...resumeData}
      customSections={customSections}
      customSectionData={customSectionData}
      sectionOrder={sectionOrder}
    />
  );
};

export default TemplateRenderer;
