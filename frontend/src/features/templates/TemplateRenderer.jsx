import React from "react";
import TemplateOne from "./template-one/TemplateOne";
import ResumePreview from "./../components/preview/ResumePreview";
import TemplateTwo from "./template-two/TemplateTwo";
import TemplateThree from "./template-three/TemplateThree"
import TemplateFour from "./template-four/TemplateFour";
import TemplateFive from "./template-five/TemplateFive";
import TemplateSix from "./template-six/TemplateSix";
import TemplateSeven from "./template-seven/TemplateSeven";
import TemplateEight from "./template-eight/TemplateEight";

const TEMPLATES = {
  "ios-developer": TemplateOne,
  "frontend-developer": TemplateTwo,
  "entry-level-frontend-developer": TemplateThree,
  "javascript-developer": TemplateFour,
  "react-frontend-developer": TemplateFive,
  "entry-level-frontend-developer-2": TemplateSix,
  "frontend-developer-2": TemplateSeven,
  "ios-developer-2": TemplateEight,

};

const TemplateRenderer = ({
  template,
  resumeData,
  customSections = [],
  customSectionData = {},
  sectionOrder,
}) => {
  const slug = template?.slug?.trim().toLowerCase();
  const SelectedTemplate = TEMPLATES[slug];

  if (SelectedTemplate) {
    return (
      <SelectedTemplate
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
