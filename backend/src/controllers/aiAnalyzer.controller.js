import { extractResumeText } from "../utils/resumeParser.js";
import { analyzeResume } from "../services/aiAnalyzer.service.js";
import logger from "../config/logger.js";
import { applyDocxImprovements } from "../utils/applyDocxImprovements.js";
import { generateImprovedResume } from "../services/aiAnalyzer.service.js";
import { generateImprovedPdf } from "../utils/generateImprovedPdf.js";
import { generateImprovedDocx } from "../utils/generateImprovedDocx.js";

export const analyzeResumeController = async (req, res) => {
    try {
        const { jobDescription } = req.body;

        const resumeFile = req.file;

        // validate the uploaded resume
        if (!resumeFile) {
            return res.status(400).json({
                success: false,
                message: "Please upload your resume.",
            });
        }

        // validate the job description
        if (typeof jobDescription !== "string" || !jobDescription.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a job description.",
            });
        }

        if (jobDescription.length > 5000) {
            return res.status(400).json({
                success: false,
                message: "job description cannot exceed 5000 characters.",
            });
        }

        // extract the text from the uploaded pdf or docx
        const resumeText = await extractResumeText(resumeFile);

        // analyze the resume using the gemini
        const analysis = await analyzeResume(
            resumeText,
            jobDescription.trim()
        );

        logger.info("Resume analysis completed successfully", {
            fileName: resumeFile.originalname,
        });

        return res.status(200).json({
            success: true,
            message: "Resume analyzed successfully.",
            data: analysis,
        });
    } catch (error) {
        logger.error("Resume analysis controller failed", {
            message: error.message,
            stack: error.stack,
        });

        // File parsing errors are handled separately from AI failures
        const clientErrors = [
            "Resume file is required.",
            "Resume file must be 5 MB or smaller.",
            "Only PDF and DOCX resumes are supported.",
            "No readable text found. The resume may be scanned or empty.",
        ];

        if (clientErrors.includes(error.message)) {
            return res.status(400).json({
                success: false,
                message: error.message,
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to analyze your resume. Please try again.",
        });
    }
}



export const applyResumeImprovementsController = async (req, res) => {
    try {
        const resumeFile = req.file;
        const { jobDescription, improvements: rawImprovements } = req.body;

        if (!resumeFile) {
            return res.status(400).json({
                success: false,
                message: "Please upload your resume.",
            });
        }

        if (!resumeFile.originalname.toLowerCase().endsWith(".docx")) {
            return res.status(400).json({
                success: false,
                message: "Only DOCX resumes are supported for applying improvements.",
            });
        }

        if (
            typeof jobDescription !== "string" ||
            !jobDescription.trim() ||
            jobDescription.length > 5000
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid job description (maximum 5000 characters).",
            });
        }

        let improvements;

        try {
            improvements = JSON.parse(rawImprovements);
        } catch {
            return res.status(400).json({
                success: false,
                message: "Invalid improvements data.",
            });
        }

        if (
            !Array.isArray(improvements) ||
            improvements.length === 0 ||
            improvements.length > 10
        ) {
            return res.status(400).json({
                success: false,
                message: "Provide between 1 and 10 improvements.",
            });
        }

        // Apply the requested changes to the DOCX.
        const updatedBuffer = await applyDocxImprovements(
            resumeFile.buffer,
            improvements
        );

        const baseName = resumeFile.originalname.replace(/\.docx$/i, "");

        logger.info("Resume improvements applied successfully", {
            fileName: resumeFile.originalname,
            improvementCount: improvements.length,
        });

        // Return the updated document without calling Gemini again.
        return res.status(200).json({
            success: true,
            message: "Resume improvements applied successfully.",
            data: {
                fileName: `${baseName}-improved.docx`,
                fileBase64: updatedBuffer.toString("base64"),
            },
        });
    } catch (error) {
        logger.error("Applying resume improvements failed", {
            message: error.message,
            stack: error.stack,
        });

        return res.status(400).json({
            success: false,
            message:
                error.message ||
                "Unable to apply improvements. Please try again.",
        });
    }
};


export const generateImprovedResumeController = async (req, res) => {
    try {
        const resumeFile = req.file;
        const { jobDescription, format, improvements: rawImprovements } = req.body;

        // Validate the uploaded resume.
        if (!resumeFile) {
            return res.status(400).json({
                success: false,
                message: "Please upload your resume.",
            });
        }

        const fileName = resumeFile.originalname.toLowerCase();

        if (!fileName.endsWith(".pdf") && !fileName.endsWith(".docx")) {
            return res.status(400).json({
                success: false,
                message: "Only PDF and DOCX resumes are supported.",
            });
        }

        // Validate the requested download format.
        if (!["pdf", "docx"].includes(format)) {
            return res.status(400).json({
                success: false,
                message: "Choose PDF or DOCX as the download format.",
            });
        }

        if (
            typeof jobDescription !== "string" ||
            !jobDescription.trim() ||
            jobDescription.length > 5000
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid job description (maximum 5000 characters).",
            });
        }

        // Parse selected improvements if provided.
        let improvements = [];

        if (rawImprovements) {
            try {
                improvements = JSON.parse(rawImprovements);
            } catch {
                return res.status(400).json({
                    success: false,
                    message: "Invalid improvements data.",
                });
            }

            if (!Array.isArray(improvements)) {
                return res.status(400).json({
                    success: false,
                    message: "Improvements must be an array.",
                });
            }
        }

        // Extract the original resume text.
        const resumeText = await extractResumeText(resumeFile);

        // Generate the complete improved resume with Gemini.
        const improvedResumeText = await generateImprovedResume(
            resumeText,
            jobDescription.trim(),
            improvements
        );

        // Export the generated resume in the selected format.
        const updatedBuffer =
            format === "pdf"
                ? await generateImprovedPdf(improvedResumeText)
                : await generateImprovedDocx(improvedResumeText);

        const baseName = resumeFile.originalname
            .replace(/\.(pdf|docx)$/i, "")
            .replace(/-improved$/i, "");

        const outputFileName = `${baseName}-improved.${format}`;

        logger.info("Improved resume generated successfully", {
            originalFileName: resumeFile.originalname,
            outputFileName,
            format,
        });

        return res.status(200).json({
            success: true,
            message: "Improved resume generated successfully.",
            data: {
                fileName: outputFileName,
                format,
                fileBase64: updatedBuffer.toString("base64"),
            },
        });
    } catch (error) {
        logger.error("Improved resume generation failed", {
            message: error.message,
            stack: error.stack,
        });

        return res.status(500).json({
            success: false,
            message: error.message || "Unable to generate the improved resume.",
        });
    }
};
