import { chromium } from "playwright";

const A4_WIDTH_PX = 794;
const A4_HEIGHT_PX = 1122; // A4 = 1122.5px, so 1122 avoids spill-over blank pages

export const generateResumePdf = async ({ html, css: rawCss }) => {
  // Remove @import (fonts are loaded with a <link> tag below).
  // Safe for URLs that contain ";" inside url(...)
  const css = (rawCss || "").replace(/@import\s+url\([^)]*\)\s*;?/gi, "");

  let browser;

  try {
    browser = await chromium.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage({
      viewport: {
        width: A4_WIDTH_PX,
        height: A4_HEIGHT_PX,
      },
      deviceScaleFactor: 1,
    });

    const finalHtml = `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <!-- Template One: Montserrat | Template Two: Open Sans, Merriweather -->
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Open+Sans:wght@400;700&family=Merriweather:ital,wght@0,400;0,700;1,700&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Open+Sans:wght@400;700&family=Merriweather:ital,wght@0,400;0,700;1,700&family=EB+Garamond:ital,wght@0,400;0,500;0,700;1,400&display=swap" rel="stylesheet">

    <style>
      /* Minimal Tailwind-preflight-like reset so PDF matches the preview */
      *, *::before, *::after { box-sizing: border-box; border: 0 solid; }
      h1, h2, h3, h4, h5, h6, p { margin: 0; }
      ul, ol { margin: 0; padding: 0; }
      a { color: inherit; text-decoration: inherit; }

      /* Template CSS from the frontend */
      ${css}

      @page { size: A4; margin: 0; }

      html, body {
        margin: 0;
        padding: 0;
        background: #ffffff;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }

      /* !important is needed because the frontend sets inline
         height:1123px and zoom on each page element */
      .resume-page {
        width: ${A4_WIDTH_PX}px !important;
        height: ${A4_HEIGHT_PX}px !important;
        min-height: ${A4_HEIGHT_PX}px !important;
        margin: 0 !important;
        overflow: hidden;
        box-shadow: none !important;
        zoom: 1 !important;
        break-after: page;
        page-break-after: always;
      }

      .resume-page:last-child {
        break-after: auto;
        page-break-after: auto;
      }

      /* Oversized entries: let the page grow instead of clipping */
      .resume-page.resume-page--expanded {
        height: auto !important;
        overflow: visible;
      }
    </style>
  </head>
  <body>${html}</body>
</html>`;

    await page.setContent(finalHtml, {
      waitUntil: "networkidle",
      timeout: 60000,
    });

    await page.emulateMedia({ media: "print" });

    // Wait for fonts of both templates.
    // If the server has no internet, continue with the fallback fonts.
    await page.evaluate(async () => {
      try {
        await Promise.all([
          // Template One
          document.fonts.load('400 11px "Montserrat"'),
          document.fonts.load('700 11px "Montserrat"'),
          document.fonts.load('italic 400 11px "Montserrat"'),
          // Template Two
          document.fonts.load('400 11px "Open Sans"'),
          document.fonts.load('700 11px "Open Sans"'),
          document.fonts.load('400 11px "Merriweather"'),
          document.fonts.load('700 11px "Merriweather"'),
          document.fonts.load('italic 700 11px "Merriweather"'),
          // Template Three
          document.fonts.load('400 11px "EB Garamond"'),
          document.fonts.load('700 11px "EB Garamond"'),
        ]);
        await document.fonts.ready;
      } catch (error) {
        console.warn("Font loading failed, using fallback font.", error);
      }
    });

    // Diagnostics: works for every template (.resume-template is common)
    const diagnostics = await page.evaluate(() => {
      const template = document.querySelector(".resume-template");

      if (!template) return { error: "Template element not found" };

      const style = getComputedStyle(template);

      return {
        templateClass: template.className,
        padding: style.padding,
        fontSize: style.fontSize,
        fontFamily: style.fontFamily,
        pages: document.querySelectorAll(".resume-page").length,
      };
    });

    if (diagnostics.error) {
      throw new Error(diagnostics.error);
    }

    console.log("PDF diagnostics:", diagnostics);

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: false,
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
    });

    return pdfBuffer;
  } catch (error) {
    console.error("PDF GENERATION ERROR:", error);
    throw error;
  } finally {
    if (browser) {
      await browser.close();
    }
  }
};