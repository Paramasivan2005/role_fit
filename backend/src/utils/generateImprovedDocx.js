
import {
    Document,
    Packer,
    Paragraph,
    TextRun,
    HeadingLevel,
} from "docx";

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

const cleanText = (text) =>
    text
        .replace(/\r/g, "")
        .replace(/\t/g, " ")
        .replace(/[ \u00A0]+/g, " ")
        .trim();

export const generateImprovedDocx = async (resumeText) => {
    if (typeof resumeText !== "string" || !resumeText.trim()) {
        throw new Error("Improved resume text is required.");
    }

    const lines = resumeText
        .split("\n")
        .map(cleanText);

    const children = [];
    let firstContentLine = true;

    for (const line of lines) {
        if (!line) {
            continue;
        }

        const normalizedHeading = line
            .replace(/[:：]\s*$/, "")
            .toLowerCase();

        const isSectionHeading =
            SECTION_HEADINGS.has(normalizedHeading);

        const isBullet = /^[-*•]\s+/.test(line);
        const bulletText = line.replace(/^[-*•]\s+/, "");

        if (firstContentLine) {
            children.push(
                new Paragraph({
                    children: [
                        new TextRun({
                            text: line,
                            bold: true,
                            size: 32,
                            color: "17365D",
                        }),
                    ],
                    spacing: { after: 180 },
                })
            );

            firstContentLine = false;
            continue;
        }

        if (isSectionHeading) {
            children.push(
                new Paragraph({
                    text: normalizedHeading.toUpperCase(),
                    heading: HeadingLevel.HEADING_1,
                    thematicBreak: false,
                    spacing: {
                        before: 260,
                        after: 100,
                    },
                    border: {
                        bottom: {
                            color: "B7C9D6",
                            size: 5,
                            space: 4,
                            style: "single",
                        },
                    },
                })
            );
            continue;
        }

        if (isBullet) {
            children.push(
                new Paragraph({
                    children: [new TextRun(bulletText)],
                    bullet: { level: 0 },
                    spacing: { after: 70 },
                    indent: {
                        left: 360,
                        hanging: 180,
                    },
                })
            );
            continue;
        }

        children.push(
            new Paragraph({
                children: [new TextRun(line)],
                spacing: { after: 90 },
            })
        );
    }

    const document = new Document({
        creator: "RoleFit",
        title: "Improved ATS-Friendly Resume",
        description: "Resume generated using RoleFit",
        styles: {
            default: {
                document: {
                    run: {
                        font: "Arial",
                        size: 20,
                        color: "222222",
                    },
                    paragraph: {
                        spacing: {
                            line: 276,
                        },
                    },
                },
                headings: {
                    title: {
                        run: {
                            font: "Arial",
                            size: 28,
                            bold: true,
                        },
                        paragraph: {
                            spacing: { before: 120, after: 180 },
                        },
                    },
                    heading1: {
                        run: {
                            font: "Arial",
                            size: 23,
                            bold: true,
                            color: "17365D",
                        },
                        paragraph: {
                            spacing: { before: 260, after: 100 },
                        },
                    },
                },
            },
        },
        sections: [
            {
                properties: {
                    page: {
                        margin: {
                            top: 720,
                            right: 850,
                            bottom: 720,
                            left: 850,
                        },
                    },
                },
                children,
            },
        ],
    });

    return Packer.toBuffer(document);
};