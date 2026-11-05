import { randomUUID } from "node:crypto";
import {
    analyzeResume,
    generateImprovedResume,
} from "../services/aiAnalyzer.service.js";
import { createNotification } from "../services/notification.service.js";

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
    let uploadedOriginalStoragePath = null;
    let uploadedStoragePath = null;

    try {
        const resumeFile = req.file;

        const {
            jobDescription,
            format,
            improvements: rawImprovements,
            atsScore: rawAtsScore,
        } = req.body;

        // 1. Validate ATS score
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

        // 2. Check authentication
        if (!req.user?.id) {
            return res.status(401).json({
                success: false,
                message: "Please log in to save your generated resume.",
            });
        }

        // 3. Validate uploaded resume
        if (!resumeFile) {
            return res.status(400).json({
                success: false,
                message: "Please upload your resume.",
            });
        }

        const originalFileName = resumeFile.originalname;

        if (!/\.(pdf|docx)$/i.test(originalFileName)) {
            return res.status(400).json({
                success: false,
                message: "Only PDF and DOCX resumes are supported.",
            });
        }

        if (!resumeFile.buffer) {
            return res.status(400).json({
                success: false,
                message: "Resume file data is missing. Check Multer memory storage.",
            });
        }

        // 4. Validate output format
        if (!["pdf", "docx"].includes(format)) {
            return res.status(400).json({
                success: false,
                message: "Choose PDF or DOCX as the download format.",
            });
        }

        // 5. Validate job description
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

        // 6. Parse selected improvements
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

        // 7. Extract original resume text
        const resumeText = await extractResumeText(resumeFile);

        // 8. Generate improved resume text
        const improvedResumeText = await generateImprovedResume(
            resumeText,
            jobDescription.trim(),
            improvements
        );

        // 9. Generate improved file
        const updatedBuffer =
            format === "pdf"
                ? await generateImprovedPdf(improvedResumeText)
                : await generateImprovedDocx(improvedResumeText);

        // 10. Prepare safe filenames
        const baseName = originalFileName
            .replace(/\.(pdf|docx)$/i, "")
            .replace(/-improved$/i, "");

        const outputFileName = `${baseName}-improved.${format}`;

        const safeOriginalFileName = originalFileName.replace(
            /[^a-zA-Z0-9._-]/g,
            "_"
        );

        const safeOutputFileName = outputFileName.replace(
            /[^a-zA-Z0-9._-]/g,
            "_"
        );

        // 11. Create unique paths for this user
        const originalStoragePath =
            `${req.user.id}/${randomUUID()}-original-${safeOriginalFileName}`;

        const storagePath =
            `${req.user.id}/${randomUUID()}-${safeOutputFileName}`;

        const originalContentType =
            /\.pdf$/i.test(originalFileName)
                ? "application/pdf"
                : DOCX_CONTENT_TYPE;

        const contentType =
            format === "pdf"
                ? "application/pdf"
                : DOCX_CONTENT_TYPE;

        // 12. Upload ORIGINAL resume first
        const { error: originalUploadError } = await supabase.storage
            .from(STORAGE_BUCKET)
            .upload(originalStoragePath, resumeFile.buffer, {
                contentType: originalContentType,
                upsert: false,
            });

        if (originalUploadError) {
            throw new Error(
                `Original resume upload failed: ${originalUploadError.message}`
            );
        }

        uploadedOriginalStoragePath = originalStoragePath;

        // 13. Generate signed URL AFTER uploading the original
        // URL expiry: one year (in seconds)
        const { data: originalUrlData, error: originalUrlError } =
            await supabase.storage
                .from(STORAGE_BUCKET)
                .createSignedUrl(
                    originalStoragePath,
                    60 * 60 * 24 * 365
                );

        if (originalUrlError || !originalUrlData?.signedUrl) {
            throw new Error(
                `Unable to generate original resume URL: ${originalUrlError?.message || "Signed URL was not returned."
                }`
            );
        }

        const originalDownloadUrl = originalUrlData.signedUrl;

        // 14. Upload IMPROVED resume
        const { error: uploadError } = await supabase.storage
            .from(STORAGE_BUCKET)
            .upload(storagePath, updatedBuffer, {
                contentType,
                upsert: false,
            });

        if (uploadError) {
            throw new Error(
                `Improved resume upload failed: ${uploadError.message}`
            );
        }

        uploadedStoragePath = storagePath;

        // 15. Save both resume locations in Neon through Prisma
        const savedResume = await prisma.resume.create({
            data: {
                userId: req.user.id,
                title: outputFileName.replace(/\.(pdf|docx)$/i, ""),
                fileName: outputFileName,
                format,

                // Original resume: signed Supabase URL
                originalUrl: originalDownloadUrl,

                // Improved resume: Supabase storage path
                editedUrl: storagePath,

                jobDescription: jobDescription.trim(),
                atsScore: parsedAtsScore,
            },
        });

        // 16. Database save succeeded; keep both uploaded files
        uploadedOriginalStoragePath = null;
        uploadedStoragePath = null;

        logger.info("Improved resume generated and saved successfully", {
            userId: req.user.id,
            resumeId: savedResume.id,
            outputFileName,
            format,
        });

        // 17.1 Create notification after successful resume generation
        try {
            await createNotification({
                userId: req.user.id,
                type: "RESUME_GENERATED",
                title: "Improved resume generated",
                message: `Your improved ${format.toUpperCase()} resume is ready to download.`,
                link: "/resumes",
            });

            logger.info("Resume generation notification created", {
                userId: req.user.id,
                resumeId: savedResume.id,
            });
        } catch (notificationError) {
            // Notification failure should not affect resume generation.
            logger.error("Resume notification creation failed", {
                message: notificationError.message,
                userId: req.user.id,
                resumeId: savedResume.id,
            });
        }

        // 17. Return the existing Base64 response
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

        // 18. Clean up any files uploaded before the failure
        const pathsToRemove = [
            uploadedOriginalStoragePath,
            uploadedStoragePath,
        ].filter(Boolean);

        if (pathsToRemove.length > 0) {
            const { error: cleanupError } = await supabase.storage
                .from(STORAGE_BUCKET)
                .remove(pathsToRemove);

            if (cleanupError) {
                logger.error("Resume cleanup failed", {
                    message: cleanupError.message,
                    pathsToRemove,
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


