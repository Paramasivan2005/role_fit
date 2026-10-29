import { fromNodeHeaders } from "better-auth/node";

import { auth } from "../config/auth.js";
import prisma from "../config/prisma.js";
import logger from "../config/logger.js";
import { analyzeJob } from "../services/analyzeJob.service.js";

const getAuthenticatedUser = async (req) => {
    const session = await auth.api.getSession({
        headers: fromNodeHeaders(req.headers),
    });

    return session?.user ?? null;
};

// POST /api/analyze-job/analyze
export const analyzeJobController = async (req, res) => {
    try {
        const user = await getAuthenticatedUser(req);

        if (!user?.id) {
            return res.status(401).json({
                success: false,
                message: "Authentication required. Please log in.",
            });
        }

        const { jobTitle, companyName, jobDescription } = req.body ?? {};

        // Validate before making a Gemini API request.
        if (
            typeof jobTitle !== "string" ||
            typeof companyName !== "string" ||
            typeof jobDescription !== "string" ||
            !jobTitle.trim() ||
            !companyName.trim() ||
            !jobDescription.trim()
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Job title, company name, and job description are required.",
            });
        }

        // Generate the structured analysis using Gemini.
        const analysisResult = await analyzeJob({
            jobTitle,
            companyName,
            jobDescription,
        });

        // Persist the analysis against the authenticated user.
        const savedAnalysis = await prisma.jobAnalysis.create({
            data: {
                userId: user.id,
                jobTitle: jobTitle.trim(),
                company: companyName.trim(),
                jobDescription: jobDescription.trim(),
                analysisResult,
            },
        });

        return res.status(201).json({
            success: true,
            message: "Job analysis completed successfully.",
            data: savedAnalysis,
        });
    } catch (error) {
        logger.error("Analyze Job controller failed", {
            message: error?.message,
            status: error?.status,
            code: error?.code,
        });

        if (error?.statusCode === 400) {
            return res.status(400).json({
                success: false,
                message: error.message,
            });
        }

        return res.status(500).json({
            success: false,
            message:
                "Unable to analyze this job right now. Please try again.",
        });
    }
};

// GET /api/analyze-job/history
export const getJobAnalysisHistoryController = async (req, res) => {
    try {
        const user = await getAuthenticatedUser(req);

        if (!user?.id) {
            return res.status(401).json({
                success: false,
                message: "Authentication required. Please log in.",
            });
        }

        const history = await prisma.jobAnalysis.findMany({
            where: {
                userId: user.id,
            },
            select: {
                id: true,
                jobTitle: true,
                company: true,
                createdAt: true,
                updatedAt: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        return res.status(200).json({
            success: true,
            count: history.length,
            data: history,
        });
    } catch (error) {
        logger.error("Job analysis history retrieval failed", {
            message: error?.message,
        });

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve job analysis history.",
        });
    }
};

// GET /api/analyze-job/:id
export const getJobAnalysisByIdController = async (req, res) => {
    try {
        const user = await getAuthenticatedUser(req);

        if (!user?.id) {
            return res.status(401).json({
                success: false,
                message: "Authentication required. Please log in.",
            });
        }

        const { id } = req.params;

        if (!id || typeof id !== "string") {
            return res.status(400).json({
                success: false,
                message: "A valid analysis ID is required.",
            });
        }

        const analysis = await prisma.jobAnalysis.findFirst({
            where: {
                id,
                userId: user.id,
            },
        });

        if (!analysis) {
            return res.status(404).json({
                success: false,
                message: "Job analysis not found.",
            });
        }

        return res.status(200).json({
            success: true,
            data: analysis,
        });
    } catch (error) {
        logger.error("Job analysis retrieval failed", {
            message: error?.message,
        });

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve this job analysis.",
        });
    }
};

// DELETE /api/analyze-job/:id
export const deleteJobAnalysisController = async (req, res) => {
    try {
        const user = await getAuthenticatedUser(req);

        if (!user?.id) {
            return res.status(401).json({
                success: false,
                message: "Authentication required. Please log in.",
            });
        }

        const { id } = req.params;

        if (!id || typeof id !== "string") {
            return res.status(400).json({
                success: false,
                message: "A valid analysis ID is required.",
            });
        }

        // Delete only if this analysis belongs to the logged-in user.
        const result = await prisma.jobAnalysis.deleteMany({
            where: {
                id,
                userId: user.id,
            },
        });

        if (result.count === 0) {
            return res.status(404).json({
                success: false,
                message: "Job analysis not found.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Job analysis deleted successfully.",
        });
    } catch (error) {
        logger.error("Job analysis deletion failed", {
            message: error?.message,
        });

        return res.status(500).json({
            success: false,
            message: "Unable to delete this job analysis.",
        });
    }
};
