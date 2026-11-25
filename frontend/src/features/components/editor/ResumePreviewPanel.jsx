import React, { useEffect, useRef, useState } from "react";
import "./ResumePreviewPanel.css";
import TemplateRenderer from "../../templates/TemplateRenderer";

const PAGE_WIDTH = 794;
const PAGE_HEIGHT = 1123;

const ResumePreviewPanel = ({
  template,
  personalInfo,
  summary,
  skills,
  customSections,
  projects,
  education,
  customSectionData,
  workExperience,
  certifications,
  sectionOrder,
}) => {
  const [scale, setScale] = useState(1);

  const viewportRef = useRef(null);
  const sourceRef = useRef(null);
  const pagesRef = useRef(null);
  const renderIdRef = useRef(0);

  // Scale the A4 pages to fit the available preview width.
  useEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport) return;

    const updateScale = () => {
      const availableWidth = viewport.clientWidth - 24;

      const nextScale = Math.min(1, Math.max(0.1, availableWidth / PAGE_WIDTH));

      setScale(nextScale);
    };

    updateScale();

    const observer = new ResizeObserver(updateScale);
    observer.observe(viewport);

    return () => observer.disconnect();
  }, []);

  // Split the resume into A4 pages without Paged.js.
  useEffect(() => {
    let cancelled = false;
    const currentRenderId = ++renderIdRef.current;

    const generatePages = async () => {
      const source = sourceRef.current;
      const target = pagesRef.current;

      if (!source || !target) return;

      target.replaceChildren();

      try {
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }

        if (cancelled || currentRenderId !== renderIdRef.current) {
          return;
        }

        const originalTemplate = source.querySelector(".template-one");

        if (!originalTemplate) {
          console.warn("CSS pagination currently supports TemplateOne only.");
          return;
        }

        const createPage = () => {
          const page = originalTemplate.cloneNode(false);

          page.classList.add("resume-page");

          page.style.width = `${PAGE_WIDTH}px`;
          page.style.height = `${PAGE_HEIGHT}px`;
          page.style.minHeight = `${PAGE_HEIGHT}px`;

          target.appendChild(page);

          return page;
        };

        const isOverflowing = (page) => {
          return page.scrollHeight > page.clientHeight + 1;
        };

        let currentPage = createPage();

        const createSectionSegment = (page, heading) => {
          const section = document.createElement("section");

          section.className = "ios-section";

          if (heading) {
            section.appendChild(heading.cloneNode(true));
          }

          page.appendChild(section);

          return section;
        };

        const originalElements = Array.from(originalTemplate.children);

        for (const element of originalElements) {
          if (cancelled || currentRenderId !== renderIdRef.current) {
            return;
          }

          // Handle resume sections separately so their entries
          // can move to another page without losing the heading.
          if (element.classList.contains("ios-section")) {
            const heading = element.querySelector(".ios-section-title");

            const contentElements = Array.from(element.children).filter(
              (child) => !child.classList.contains("ios-section-title"),
            );

            if (contentElements.length === 0) {
              const sectionClone = element.cloneNode(true);

              currentPage.appendChild(sectionClone);

              if (isOverflowing(currentPage)) {
                currentPage.removeChild(sectionClone);

                if (currentPage.children.length > 0) {
                  currentPage = createPage();
                  currentPage.appendChild(sectionClone);
                } else {
                  currentPage.appendChild(sectionClone);
                  currentPage.classList.add("resume-page--expanded");
                }
              }

              continue;
            }

            let currentSegment = null;

            for (const contentElement of contentElements) {
              if (!currentSegment) {
                currentSegment = createSectionSegment(currentPage, heading);
              }

              const contentClone = contentElement.cloneNode(true);

              currentSegment.appendChild(contentClone);

              if (!isOverflowing(currentPage)) {
                continue;
              }

              // Remove the entry temporarily.
              currentSegment.removeChild(contentClone);

              const headingCount = heading ? 1 : 0;

              const hasPreviousEntries =
                currentSegment.children.length > headingCount;

              const hasOtherPageContent = Array.from(currentPage.children).some(
                (child) => child !== currentSegment,
              );

              if (hasPreviousEntries || hasOtherPageContent) {
                // If the section has no entries yet, move its
                // heading together with the first entry.
                if (!hasPreviousEntries) {
                  currentPage.removeChild(currentSegment);
                }

                currentPage = createPage();

                currentSegment = createSectionSegment(currentPage, heading);

                currentSegment.appendChild(contentClone);
              } else {
                // An individual entry is taller than a full page.
                // Preserve it instead of clipping or deleting it.
                currentSegment.appendChild(contentClone);

                currentPage.classList.add("resume-page--expanded");
              }

              // If one individual entry is taller than the page,
              // allow the page to expand so no content is lost.
              if (isOverflowing(currentPage)) {
                currentPage.classList.add("resume-page--expanded");
              }
            }

            continue;
          }

          // Handle elements outside sections, such as the header.
          const elementClone = element.cloneNode(true);

          currentPage.appendChild(elementClone);

          if (isOverflowing(currentPage)) {
            currentPage.removeChild(elementClone);

            if (currentPage.children.length > 0) {
              currentPage = createPage();
              currentPage.appendChild(elementClone);
            } else {
              currentPage.appendChild(elementClone);

              currentPage.classList.add("resume-page--expanded");
            }

            if (isOverflowing(currentPage)) {
              currentPage.classList.add("resume-page--expanded");
            }
          }
        }

        console.log(
          "Resume pages generated:",
          target.querySelectorAll(".resume-page").length,
        );
      } catch (error) {
        console.error("Resume pagination failed:", error);
      }
    };

    generatePages();

    return () => {
      cancelled = true;
    };
  }, [
    template,
    personalInfo,
    summary,
    skills,
    customSections,
    projects,
    education,
    customSectionData,
    workExperience,
    certifications,
    sectionOrder,
  ]);

  return (
    <section className="bg-gray-200 rounded-xl p-6 min-w-0">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">Live Preview</h2>

          <p className="text-sm text-gray-500">Your resume will appear here</p>
        </div>

        <span className="text-xs bg-white px-3 py-1.5 rounded-full text-gray-600">
          A4 Preview
        </span>
      </div>

      <div className="resume-preview-viewport" ref={viewportRef}>
        {/* Hidden source used to measure the original resume. */}
        <div className="resume-preview-source" ref={sourceRef}>
          <TemplateRenderer
            template={template}
            resumeData={{
              personalInfo,
              summary,
              skills,
              projects,
              education,
              workExperience,
              certifications,
            }}
            customSections={customSections}
            customSectionData={customSectionData}
            sectionOrder={sectionOrder}
          />
        </div>

        {/* Generated A4 pages. */}
        <div
          className="resume-preview-pages"
          ref={pagesRef}
          style={{ "--resume-scale": scale }}
        />
      </div>
    </section>
  );
};

export default ResumePreviewPanel;
