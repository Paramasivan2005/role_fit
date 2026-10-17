import { randomUUID } from "node:crypto";
import {
    analyzeResume,
    generateImprovedResume,
} from "../services/aiAnalyzer.service.js";

import { extractResumeText } from "../utils/resumeParser.js";
import { applyDocxImprovements } from "../utils/applyDocxImprovements.js";
import { generateImprovedPdf } from "../utils/generateImprovedPdf.js";
import { generateImprovedDocx } from "../utils/generateImprovedDocx.js";

import logger from "../config/logger.js";
import prisma from "../config/prisma.js";
import supabase from "../config/supabase.js";

const STORAGE_BUCKET = "user-resumes";

const DOCX_CONTENT_TYPE = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";


// --------------------------------------------------
// 1. Analyze Resume
// --------------------------------------------------

export const analyzeResumeController = async (req, res) => {
    try {
        const { jobDescription } = req.body;
        const resumeFile = req.file;

        // Validate the uploaded resume.
        if (!resumeFile) {
            return res.status(400).json({
                success: false,
                message: "Please upload your resume.",
            });
        }

        // Validate the job description.
        if (
            typeof jobDescription !== "string" ||
            !jobDescription.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a job description.",
            });
        }

        if (jobDescription.length > 5000) {
            return res.status(400).json({
                success: false,
                message: "Job description cannot exceed 5000 characters.",
            });
        }

        // Extract text from the uploaded PDF or DOCX.
        const resumeText = await extractResumeText(resumeFile);

        // Analyze the resume using Gemini.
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
};


// --------------------------------------------------
// 2. Apply Selected Improvements to a DOCX
// --------------------------------------------------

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
                message:
                    "Only DOCX resumes are supported for applying improvements.",
            });
        }

        if (
            typeof jobDescription !== "string" ||
            !jobDescription.trim() ||
            jobDescription.length > 5000
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Please provide a valid job description (maximum 5000 characters).",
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
        const outputFileName = `${baseName}-improved.docx`;

        logger.info("Resume improvements applied successfully", {
            fileName: resumeFile.originalname,
            improvementCount: improvements.length,
        });

        // Return the updated document without calling Gemini again.
        return res.status(200).json({
            success: true,
            message: "Resume improvements applied successfully.",
            data: {
                fileName: outputFileName,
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


// --------------------------------------------------
// 3. Generate, Upload, and Save Improved Resume
// --------------------------------------------------

export const generateImprovedResumeController = async (req, res) => {
    let uploadedStoragePath = null;

    try {
        const resumeFile = req.file;
        const {
            jobDescription,
            format,
            improvements: rawImprovements,
            atsScore: rawAtsScore,
        } = req.body;

        const parsedAtsScore = Number(rawAtsScore);

        if (
            rawAtsScore === undefined ||
            rawAtsScore === "" ||
            !Number.isInteger(parsedAtsScore) ||
            parsedAtsScore < 0 ||
            parsedAtsScore > 100
        ) {
            return res.status(400).json({
                success: false,
                message: "A valid ATS score between 0 and 100 is required.",
            });
        }

        // Authentication middleware must set req.user.
        if (!req.user?.id) {
            return res.status(401).json({
                success: false,
                message: "Please log in to save your generated resume.",
            });
        }

        // Validate the uploaded resume.
        if (!resumeFile) {
            return res.status(400).json({
                success: false,
                message: "Please upload your resume.",
            });
        }

        const originalFileName = resumeFile.originalname.toLowerCase();

        if (
            !originalFileName.endsWith(".pdf") &&
            !originalFileName.endsWith(".docx")
        ) {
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

        // Validate the job description.
        if (
            typeof jobDescription !== "string" ||
            !jobDescription.trim() ||
            jobDescription.length > 5000
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Please provide a valid job description (maximum 5000 characters).",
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

        // Generate the file in the requested format.
        const updatedBuffer =
            format === "pdf"
                ? await generateImprovedPdf(improvedResumeText)
                : await generateImprovedDocx(improvedResumeText);

        const baseName = resumeFile.originalname
            .replace(/\.(pdf|docx)$/i, "")
            .replace(/-improved$/i, "");

        const outputFileName = `${baseName}-improved.${format}`;

        // Create a safe, unique path for this user's generated resume.
        const safeFileName = outputFileName.replace(
            /[^a-zA-Z0-9._-]/g,
            "_"
        );

        const storagePath = `${req.user.id}/${randomUUID()}-${safeFileName}`;

        const contentType =
            format === "pdf" ? "application/pdf" : DOCX_CONTENT_TYPE;

        // Upload the generated file to Supabase Storage.
        const { error: uploadError } = await supabase.storage
            .from(STORAGE_BUCKET)
            .upload(storagePath, updatedBuffer, {
                contentType,
                upsert: false,
            });

        if (uploadError) {
            logger.error("Generated resume upload failed", {
                message: uploadError.message,
                userId: req.user.id,
            });

            throw new Error(
                "Unable to upload your generated resume. Please try again."
            );
        }

        uploadedStoragePath = storagePath;

        // Save the resume metadata in Neon through Prisma.
        // editedUrl stores the Supabase storage path, not a public URL.
        let savedResume;

        try {
            savedResume = await prisma.resume.create({
                data: {
                    userId: req.user.id,
                    title: outputFileName.replace(/\.(pdf|docx)$/i, ""),
                    fileName: outputFileName,
                    format,
                    editedUrl: storagePath,
                    jobDescription: jobDescription.trim(),
                    atsScore: parsedAtsScore,
                },
            });
        } catch (databaseError) {
            // Remove the uploaded file if the database insert fails.
            const { error: cleanupError } = await supabase.storage
                .from(STORAGE_BUCKET)
                .remove([storagePath]);

            if (cleanupError) {
                logger.error("Generated resume cleanup failed", {
                    message: cleanupError.message,
                    storagePath,
                });
            } else {
                uploadedStoragePath = null;
            }

            throw databaseError;
        }

        logger.info("Improved resume generated and saved successfully", {
            userId: req.user.id,
            resumeId: savedResume.id,
            outputFileName,
            format,
        });

        // Keep the existing Base64 response so the frontend download
        // continues working, and include the saved resume's ID.
        return res.status(200).json({
            success: true,
            message: "Improved resume generated and saved successfully.",
            data: {
                resumeId: savedResume.id,
                savedToCloud: true,
                fileName: outputFileName,
                format,
                fileBase64: updatedBuffer.toString("base64"),
            },
        });
    } catch (error) {
        logger.error("Improved resume generation failed", {
            message: error.message,
            stack: error.stack,
            userId: req.user?.id,
        });

        // Best-effort cleanup for failures after uploading.
        if (uploadedStoragePath) {
            const { error: cleanupError } = await supabase.storage
                .from(STORAGE_BUCKET)
                .remove([uploadedStoragePath]);

            if (cleanupError) {
                logger.error("Generated resume cleanup failed", {
                    message: cleanupError.message,
                    storagePath: uploadedStoragePath,
                });
            }
        }

        return res.status(500).json({
            success: false,
            message:
                error.message ||
                "Unable to generate the improved resume.",
        });
    }
};
