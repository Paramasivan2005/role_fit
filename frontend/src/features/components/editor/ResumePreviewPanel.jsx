import React, { useEffect, useRef, useState } from "react";
import "./ResumePreviewPanel.css";
import TemplateRenderer from "../../templates/TemplateRenderer";

const PAGE_WIDTH = 794;
const PAGE_HEIGHT = 1123;

// Bottom padding used by two-column templates (must match TemplateTwo.css padding-bottom)
const PAGE_PADDING_BOTTOM = 48;

const ResumePreviewPanel = ({
  template,
  fontScale = 1,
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

  // Split the resume into A4 pages.
  useEffect(() => {
    let cancelled = false;
    const currentRenderId = ++renderIdRef.current;

    const isCancelled = () =>
      cancelled || currentRenderId !== renderIdRef.current;

    // Creates an empty page shell (same classes as the template root)
    const createPageShell = (originalTemplate, target) => {
      const page = originalTemplate.cloneNode(false);

      page.classList.add("resume-page");
      page.style.setProperty("--font-scale", fontScale);

      page.style.width = `${PAGE_WIDTH}px`;
      page.style.height = `${PAGE_HEIGHT}px`;
      page.style.minHeight = `${PAGE_HEIGHT}px`;

      target.appendChild(page);

      return page;
    };

    // ------------------------------------------------------------
    // SINGLE COLUMN templates (TemplateOne etc.)
    // Needs: .resume-section, .resume-section-title
    // ------------------------------------------------------------
    const paginateSingleColumn = (originalTemplate, target) => {
      const createPage = () => createPageShell(originalTemplate, target);

      const isOverflowing = (page) => page.scrollHeight > page.clientHeight + 1;

      let currentPage = createPage();

      const createSectionSegment = (page, heading, sourceSection) => {
        const section = sourceSection.cloneNode(false);

        if (heading) {
          section.appendChild(heading.cloneNode(true));
        }

        page.appendChild(section);

        return section;
      };

      const originalElements = Array.from(originalTemplate.children);

      for (const element of originalElements) {
        if (isCancelled()) return;

        if (element.classList.contains("resume-section")) {
          const heading = element.querySelector(".resume-section-title");

          const contentElements = Array.from(element.children).filter(
            (child) => !child.classList.contains("resume-section-title"),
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
              currentSegment = createSectionSegment(
                currentPage,
                heading,
                element,
              );
            }

            const contentClone = contentElement.cloneNode(true);

            currentSegment.appendChild(contentClone);

            if (!isOverflowing(currentPage)) continue;

            currentSegment.removeChild(contentClone);

            const headingCount = heading ? 1 : 0;

            const hasPreviousEntries =
              currentSegment.children.length > headingCount;

            const hasOtherPageContent = Array.from(currentPage.children).some(
              (child) => child !== currentSegment,
            );

            if (hasPreviousEntries || hasOtherPageContent) {
              if (!hasPreviousEntries) {
                currentPage.removeChild(currentSegment);
              }

              currentPage = createPage();

              currentSegment = createSectionSegment(
                currentPage,
                heading,
                element,
              );

              currentSegment.appendChild(contentClone);
            } else {
              currentSegment.appendChild(contentClone);
              currentPage.classList.add("resume-page--expanded");
            }

            if (isOverflowing(currentPage)) {
              currentPage.classList.add("resume-page--expanded");
            }
          }

          continue;
        }

        // Elements outside sections (header etc.)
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
    };

    // ------------------------------------------------------------
    // TWO COLUMN templates (TemplateTwo etc.)
    // Needs:
    //   .resume-header          -> shown on first page only
    //   .resume-columns         -> wrapper of the columns
    //   .resume-col[data-col]   -> each column (filled independently)
    //   .resume-section / .resume-section-title inside columns
    // ------------------------------------------------------------
    const paginateTwoColumn = (originalTemplate, target) => {
      const sourceHeader = originalTemplate.querySelector(".resume-header");
      const sourceColumnsWrap =
        originalTemplate.querySelector(".resume-columns");
      const sourceColumns = Array.from(sourceColumnsWrap.children);

      const pages = [];

      const createPage = () => {
        const isFirst = pages.length === 0;
        const page = createPageShell(originalTemplate, target);

        if (isFirst && sourceHeader) {
          page.appendChild(sourceHeader.cloneNode(true));
        }

        const wrap = sourceColumnsWrap.cloneNode(false);
        page.appendChild(wrap);

        const cols = sourceColumns.map((sourceCol) => {
          const col = sourceCol.cloneNode(false);
          wrap.appendChild(col);
          return col;
        });

        pages.push({ page, cols });
      };

      const ensurePage = (index) => {
        while (pages.length <= index) createPage();
      };

      // Does this column go below the usable page area?
      // Uses ratios so it works with the CSS zoom used for preview scaling.
      const columnOverflows = (page, col) => {
        const pageRect = page.getBoundingClientRect();
        const ratio = pageRect.height / PAGE_HEIGHT;

        const limit =
          pageRect.top + (PAGE_HEIGHT - PAGE_PADDING_BOTTOM) * ratio;

        return col.getBoundingClientRect().bottom > limit + 1;
      };

      ensurePage(0);

      sourceColumns.forEach((sourceCol, colIndex) => {
        let pageIndex = 0;

        const currentCol = () => pages[pageIndex].cols[colIndex];
        const currentPage = () => pages[pageIndex].page;

        Array.from(sourceCol.children).forEach((section) => {
          if (isCancelled()) return;

          const heading = section.querySelector(
            ":scope > .resume-section-title",
          );

          const items = Array.from(section.children).filter(
            (child) => !child.classList.contains("resume-section-title"),
          );

          let segment = null;

          const startSegment = () => {
            segment = section.cloneNode(false);

            if (heading) {
              segment.appendChild(heading.cloneNode(true));
            }

            currentCol().appendChild(segment);
          };

          // Section without items: just place it
          if (items.length === 0) {
            currentCol().appendChild(section.cloneNode(true));
            return;
          }

          items.forEach((item) => {
            if (isCancelled()) return;

            if (!segment) startSegment();

            const itemClone = item.cloneNode(true);

            segment.appendChild(itemClone);

            if (!columnOverflows(currentPage(), currentCol())) return;

            // Overflow: take the item out and move it to the next page
            segment.removeChild(itemClone);

            const headingCount = heading ? 1 : 0;

            const segmentHasItems = segment.children.length > headingCount;

            const colHasOtherContent = Array.from(currentCol().children).some(
              (child) => child !== segment,
            );

            if (segmentHasItems || colHasOtherContent) {
              // Never leave a heading alone at the bottom of a page
              if (!segmentHasItems) {
                currentCol().removeChild(segment);
              }

              pageIndex += 1;
              ensurePage(pageIndex);
              startSegment();
            }
            // else: the item alone is taller than a page, so keep it here.

            segment.appendChild(itemClone);
          });
        });
      });
    };

    const generatePages = async () => {
      const source = sourceRef.current;
      const target = pagesRef.current;

      if (!source || !target) return;

      target.replaceChildren();

      try {
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }

        if (isCancelled()) return;

        const originalTemplate = source.querySelector(".resume-template");

        if (!originalTemplate) {
          console.warn("Template root needs the .resume-template class.");
          return;
        }

        // Fonts used only by the clones can load late, so wait again
        target.replaceChildren();

        if (originalTemplate.querySelector(".resume-columns")) {
          paginateTwoColumn(originalTemplate, target);
        } else {
          paginateSingleColumn(originalTemplate, target);
        }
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
    fontScale,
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
        <div
          className="resume-preview-source"
          ref={sourceRef}
          style={{ "--font-scale": fontScale }}
        >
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
