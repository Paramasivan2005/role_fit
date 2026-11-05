import prisma from "../config/prisma.js";
import { auth } from "../config/auth.js";
import { fromNodeHeaders } from "better-auth/node";
import logger from "../config/logger.js";

// Fetch all resumes belonging to the logged-in user
export const getAllResumes = async (req, res) => {
  try {
    const userId = req.user.id;

    const resumes = await prisma.resume.findMany({
      where: {
        userId,
      },
      orderBy: {
        updatedAt: "desc",
      },
      select: {
        id: true,
        title: true,
        fileName: true,
        format: true,
        originalUrl: true,
        editedUrl: true,
        atsScore: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Resumes fetched successfully.",
      data: resumes,
    });
  } catch (error) {
    logger.error("Get all resumes error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch resumes.",
    });
  }
};

export const getLatestResume = async (req, res) => {
  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session?.user?.id) {
      return res.status(401).json({
        success: false,
        message: "Please log in to continue.",
      });
    }

    const resume = await prisma.resume.findFirst({
      where: {
        userId: session.user.id,
      },
      orderBy: {
        updatedAt: "desc",
      },
      select: {
        id: true,
        title: true,
        fileName: true,
        format: true,
        originalUrl: true,
        editedUrl: true,
        atsScore: true,
        updatedAt: true,
      },
    });

    return res.status(200).json({
      success: true,
      data: resume,
    });
  } catch (error) {
    console.error("Get latest resume error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch the latest resume.",
    });
  }
};