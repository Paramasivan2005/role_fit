
import { PDFDocument } from "pdf-lib";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

export const applyPdfImprovements = async (buffer, improvements) => {
    if (!Buffer.isBuffer(buffer)) {
        throw new Error("A valid PDF buffer is required.");
    }

    if (!Array.isArray(improvements) || improvements.length === 0) {
        throw new Error("Provide at least one improvement.");
    }

    let pdfJsDocument;

    try {
        const loadingTask = pdfjsLib.getDocument({
            data: new Uint8Array(buffer),
            useSystemFonts: true,
        });

        pdfJsDocument = await loadingTask.promise;

        // Confirm that pdf-lib can load the same document.
        await PDFDocument.load(buffer);

        for (const improvement of improvements) {
            const { originalText, replacementText } = improvement;

            if (
                typeof originalText !== "string" ||
                !originalText.trim() ||
                typeof replacementText !== "string" ||
                !replacementText.trim()
            ) {
                throw new Error(
                    "Each improvement needs originalText and replacementText."
                );
            }

            const searchText = originalText.trim();
            const matches = [];

            for (
                let pageNumber = 1;
                pageNumber <= pdfJsDocument.numPages;
                pageNumber += 1
            ) {
                const page = await pdfJsDocument.getPage(pageNumber);
                const textContent = await page.getTextContent();
                console.log(
                    textContent.items
                        .filter((item) => item.str?.trim())
                        .map((item) => ({
                            text: item.str,
                            transform: item.transform,
                            width: item.width,
                            height: item.height,
                            fontName: item.fontName,
                        }))
                );

                // Keep the extracted text items for diagnostics.
                const textItems = textContent.items.filter(
                    (item) => typeof item.str === "string" && item.str.length > 0
                );

                // Join items with spaces to detect text split between items.
                const pageText = textItems
                    .map((item) => item.str)
                    .join(" ")
                    .replace(/\s+/g, " ")
                    .trim();

                const normalizedPageText = pageText;
                const index = normalizedPageText.indexOf(searchText);

                if (index !== -1) {
                    matches.push({
                        pageNumber,
                        index,
                        pageText,
                    });
                }
            }

            if (matches.length === 0) {
                console.error("PDF text detection failed:", {
                    originalText: searchText,
                    pagesChecked: pdfJsDocument.numPages,
                });

                throw new Error(
                    `Text not found in the extracted PDF text: "${searchText}". ` +
                    "The text may contain different spacing, line breaks, or encoding."
                );
            }

            if (matches.length > 1) {
                throw new Error(
                    `The text "${searchText}" appears on multiple pages. ` +
                    "Please use a more specific sentence."
                );
            }

            const match = matches[0];

            const textContent = await pdfJsDocument
                .getPage(match.pageNumber)
                .then((page) => page.getTextContent());

            console.log("PDF font styles:", textContent.styles);

            // Detection only: don't produce a misleading or damaged PDF.
            throw new Error(
                `Text was detected on page ${match.pageNumber}, but PDF text ` +
                "replacement has not been implemented yet. No changes were made."
            );
        }
    } finally {
        // Release PDF.js resources using the loading task.
        // The loading task is responsible for cleaning up the PDF.
    }
};
