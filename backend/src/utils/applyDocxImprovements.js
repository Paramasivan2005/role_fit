
import JSZip from "jszip";
import { DOMParser, XMLSerializer } from "@xmldom/xmldom";

const WORD_XML_NS =
    "http://schemas.openxmlformats.org/wordprocessingml/2006/main";

const parser = new DOMParser({
    onError: (level, message) => {
        if (level === "error" || level === "fatalError") {
            throw new Error(`Invalid DOCX XML: ${message}`);
        }
    },
});

const serializer = new XMLSerializer();

const getElements = (parent, localName) =>
    Array.from(parent.getElementsByTagNameNS(WORD_XML_NS, localName));

const setWordText = (node, value) => {
    node.textContent = value;

    if (/^\s|\s$/.test(value)) {
        node.setAttribute("xml:space", "preserve");
    } else {
        node.removeAttribute("xml:space");
    }
};

const countOccurrences = (text, target) => {
    if (!target) return 0;

    let count = 0;
    let position = 0;

    while ((position = text.indexOf(target, position)) !== -1) {
        count += 1;
        position += target.length;
    }

    return count;
};

const replaceInParagraph = (paragraph, originalText, replacementText) => {
    const textNodes = getElements(paragraph, "t");
    const values = textNodes.map((node) => node.textContent || "");
    const fullText = values.join("");

    const start = fullText.indexOf(originalText);

    if (start === -1) return false;

    const end = start + originalText.length;
    let offset = 0;
    let firstTouched = true;

    for (let i = 0; i < textNodes.length; i += 1) {
        const node = textNodes[i];
        const value = values[i];
        const nodeStart = offset;
        const nodeEnd = offset + value.length;

        offset = nodeEnd;

        const overlaps =
            start < nodeEnd &&
            end > nodeStart;

        if (!overlaps) continue;

        const localStart = Math.max(0, start - nodeStart);
        const localEnd = Math.min(value.length, end - nodeStart);

        if (firstTouched) {
            const prefix = value.slice(0, localStart);
            const suffix = value.slice(localEnd);

            setWordText(
                node,
                prefix + replacementText + suffix
            );

            firstTouched = false;
        } else {
            setWordText(node, value.slice(localEnd));
        }
    }

    return true;
};

export const applyDocxImprovements = async (buffer, improvements) => {
    const zip = await JSZip.loadAsync(buffer);

    const xmlFiles = Object.keys(zip.files).filter(
        (name) =>
            /^word\/(document|header\d+|footer\d+)\.xml$/.test(name)
    );

    if (!xmlFiles.includes("word/document.xml")) {
        throw new Error("The uploaded file is not a valid DOCX document.");
    }

    const documents = new Map();

    for (const fileName of xmlFiles) {
        const xml = await zip.file(fileName).async("string");
        documents.set(fileName, parser.parseFromString(xml, "application/xml"));
    }

    for (const improvement of improvements) {
        const { originalText, replacementText } = improvement;

        if (
            typeof originalText !== "string" ||
            !originalText.trim() ||
            typeof replacementText !== "string" ||
            !replacementText.trim()
        ) {
            throw new Error("Each improvement needs originalText and replacementText.");
        }

        let totalMatches = 0;
        let matchedParagraph = null;

        for (const document of documents.values()) {
            const paragraphs = getElements(document, "p");

            for (const paragraph of paragraphs) {
                const text = getElements(paragraph, "t")
                    .map((node) => node.textContent || "")
                    .join("");

                const matches = countOccurrences(text, originalText);

                totalMatches += matches;

                if (matches > 0) {
                    matchedParagraph = paragraph;
                }
            }
        }

        if (totalMatches !== 1) {
            console.error("DOCX text matching failed:", {
                originalText,
                totalMatches,
            });

            throw new Error(
                totalMatches === 0
                    ? "Original text was not found in the uploaded resume. The resume text may have changed."
                    : `Original text appears ${totalMatches} times.`
            );
        }

        const replaced = replaceInParagraph(
            matchedParagraph,
            originalText,
            replacementText
        );

        if (!replaced) {
            throw new Error("Unable to apply the requested resume improvement.");
        }
    }

    for (const [fileName, document] of documents.entries()) {
        zip.file(fileName, serializer.serializeToString(document));
    }

    return zip.generateAsync({ type: "nodebuffer" });
};