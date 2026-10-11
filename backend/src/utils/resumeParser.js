import { PDFParse } from "pdf-parse";
import mammoth from "mammoth";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export const extractResumeText = async (file) => {
  if (!file?.buffer) {
    throw new Error("Resume file is required.");
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error("Resume file must be 5 MB or smaller.");
  }

  const fileName = file.originalname?.toLowerCase() || "";
  let text = "";

  if (fileName.endsWith(".pdf")) {
    const parser = new PDFParse({ data: file.buffer });

    try {
      const result = await parser.getText();
      text = result.text;
    } finally {
      await parser.destroy();
    }
  } else if (fileName.endsWith(".docx")) {
    const result = await mammoth.extractRawText({
      buffer: file.buffer,
    });

    text = result.value;
  } else {
    throw new Error("Only PDF and DOCX resumes are supported.");
  }

  const cleanText = text?.trim();

  if (!cleanText) {
    throw new Error(
      "No readable text found. The resume may be scanned or empty."
    );
  }

  return cleanText;
};
