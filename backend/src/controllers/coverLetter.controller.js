import prisma from "../config/prisma.js";
import logger from "../config/logger.js";
import { generateCoverLetter } from "../services/coverLetter.service.js";

export const generateCoverLetterController = async (req, res) => {
    try {
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized. Please login again.",
            });
        }

        const {
            fullName,
            jobTitle,
            companyName,
            jobDescription,
            skills = "",
            experience = "",
        } = req.body;

        // Required field validation
        if (
            !fullName?.trim() ||
            !jobTitle?.trim() ||
            !companyName?.trim() ||
            !jobDescription?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields.",
            });
        }

        // Input length validation
        if (
            fullName.length > 100 ||
            jobTitle.length > 150 ||
            companyName.length > 150 ||
            skills.length > 2000 ||
            experience.length > 3000 ||
            jobDescription.length > 10000
        ) {
            return res.status(400).json({
                success: false,
                message: "One or more fields exceed the allowed character limit.",
            });
        }

        // Generate cover letter using Gemini
        const content = await generateCoverLetter({
            fullName: fullName.trim(),
            jobTitle: jobTitle.trim(),
            companyName: companyName.trim(),
            jobDescription: jobDescription.trim(),
            skills: skills.trim(),
            experience: experience.trim(),
        });

        if (!content) {
            return res.status(500).json({
                success: false,
                message: "Failed to generate cover letter. Please try again.",
            });
        }

        // Save generated cover letter
        const coverLetter = await prisma.coverLetter.create({
            data: {
                userId,
                fullName: fullName.trim(),
                jobTitle: jobTitle.trim(),
                companyName: companyName.trim(),
                jobDescription: jobDescription.trim(),
                skills: skills.trim(),
                experience: experience.trim(),
                content,
            },
        });

        return res.status(200).json({
            success: true,
            message: "Cover letter generated successfully.",
            data: {
                coverLetter: content,
                id: coverLetter.id,
            },
        });
    } catch (error) {
        logger.error("Generate cover letter controller error:", error);

        return res.status(500).json({
            success: false,
            message:
                error.message || "Something went wrong while generating cover letter.",
        });
    }
};
