
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const SECTION_HEADINGS = new Set([
    "professional summary",
    "summary",
    "career objective",
    "objective",
    "technical skills",
    "skills",
    "work experience",
    "professional experience",
    "experience",
    "internships",
    "projects",
    "education",
    "certifications",
    "achievements",
    "awards",
    "languages",
    "activities",
    "volunteer experience",
    "publications",
    "relevant coursework",
]);

const normalizeText = (text) =>
    text
        .replace(/\r/g, "")
        .replace(/\t/g, " ")
        .replace(/[“”]/g, '"')
        .replace(/[‘’]/g, "'")
        .replace(/[–—]/g, "-")
        .replace(/…/g, "...")
        .replace(/[^\x20-\x7E\n]/g, "")
        .trim();

const wrapText = (text, font, fontSize, maxWidth) => {
    const words = text.split(/\s+/).filter(Boolean);
    const lines = [];
    let currentLine = "";

    for (const word of words) {
        const candidate = currentLine
            ? `${currentLine} ${word}`
            : word;

        if (
            font.widthOfTextAtSize(candidate, fontSize) <= maxWidth
        ) {
            currentLine = candidate;
        } else {
            if (currentLine) lines.push(currentLine);

            // Keep unusually long words from overflowing the page.
            let remaining = word;

            while (
                font.widthOfTextAtSize(remaining, fontSize) > maxWidth
            ) {
                let splitAt = remaining.length - 1;

                while (
                    splitAt > 1 &&
                    font.widthOfTextAtSize(
                        remaining.slice(0, splitAt),
                        fontSize
                    ) > maxWidth
                ) {
                    splitAt--;
                }

                lines.push(remaining.slice(0, splitAt));
                remaining = remaining.slice(splitAt);
            }

            currentLine = remaining;
        }
    }

    if (currentLine) lines.push(currentLine);

    return lines;
};

export const generateImprovedPdf = async (resumeText) => {
    if (typeof resumeText !== "string" || !resumeText.trim()) {
        throw new Error("Improved resume text is required.");
    }

    const text = normalizeText(resumeText);

    if (!text) {
        throw new Error("No printable text was found for the PDF.");
    }

    const pdfDoc = await PDFDocument.create();

    pdfDoc.setTitle("RoleFit Improved Resume");
    pdfDoc.setAuthor("RoleFit");
    pdfDoc.setSubject("ATS-friendly resume");

    const regularFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    const PAGE_WIDTH = 595.28;
    const PAGE_HEIGHT = 841.89;
    const MARGIN = 48;
    const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;
    const BOTTOM_MARGIN = 48;

    const BODY_SIZE = 10;
    const HEADING_SIZE = 12;
    const NAME_SIZE = 19;
    const LINE_HEIGHT = 14;

    let page;
    let y;

    const addPage = () => {
        page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
        y = PAGE_HEIGHT - MARGIN;
    };

    const ensureSpace = (height) => {
        if (y - height < BOTTOM_MARGIN) {
            addPage();
        }
    };

    const drawWrapped = (
        content,
        {
            font = regularFont,
            size = BODY_SIZE,
            indent = 0,
            color = rgb(0.14, 0.16, 0.19),
            lineHeight = LINE_HEIGHT,
            after = 4,
        } = {}
    ) => {
        const lines = wrapText(
            content,
            font,
            size,
            CONTENT_WIDTH - indent
        );

        for (const line of lines) {
            ensureSpace(lineHeight);

            page.drawText(line, {
                x: MARGIN + indent,
                y: y - size,
                size,
                font,
                color,
            });

            y -= lineHeight;
        }

        y -= after;
    };

    const lines = text.split("\n");
    let firstContentLine = true;

    addPage();

    for (const rawLine of lines) {
        const line = rawLine.trim();

        if (!line) {
            y -= 3;
            continue;
        }

        const normalizedHeading = line
            .replace(/[:：]\s*$/, "")
            .toLowerCase();

        if (firstContentLine) {
            drawWrapped(line, {
                font: boldFont,
                size: NAME_SIZE,
                color: rgb(0.09, 0.21, 0.36),
                lineHeight: 25,
                after: 5,
            });

            firstContentLine = false;
            continue;
        }

        if (SECTION_HEADINGS.has(normalizedHeading)) {
            ensureSpace(HEADING_SIZE + 12);

            y -= 5;

            page.drawText(normalizedHeading.toUpperCase(), {
                x: MARGIN,
                y: y - HEADING_SIZE,
                size: HEADING_SIZE,
                font: boldFont,
                color: rgb(0.09, 0.21, 0.36),
            });

            y -= HEADING_SIZE + 4;

            page.drawLine({
                start: { x: MARGIN, y },
                end: { x: PAGE_WIDTH - MARGIN, y },
                thickness: 0.6,
                color: rgb(0.72, 0.79, 0.84),
            });

            y -= 9;
            continue;
        }

        const isBullet = /^[-*•]\s+/.test(line);
        const content = line.replace(/^[-*•]\s+/, "");

        drawWrapped(
            isBullet ? `- ${content}` : content,
            {
                indent: isBullet ? 10 : 0,
                after: 3,
            }
        );
    }

    const pages = pdfDoc.getPages();

    pages.forEach((currentPage, index) => {
        currentPage.drawText(`Page ${index + 1} of ${pages.length}`, {
            x: PAGE_WIDTH - MARGIN - 75,
            y: 22,
            size: 8,
            font: regularFont,
            color: rgb(0.45, 0.45, 0.45),
        });
    });

    return Buffer.from(await pdfDoc.save());
};
