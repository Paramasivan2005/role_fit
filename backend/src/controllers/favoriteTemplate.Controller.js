
import prisma from "../config/prisma.js";
import supabase from "../config/supabase.js";
import logger from "../config/logger.js";

// Add template to favorites
export const addFavorite = async (req, res) => {
  try {
    const { id: templateId } = req.params;
    const userId = req.user.id;

    // Check whether template exists and is active
    const template = await prisma.resumeTemplate.findFirst({
      where: {
        id: templateId,
        isActive: true,
      },
    });

    if (!template) {
      return res.status(404).json({
        success: false,
        message: "Template not found.",
      });
    }

    // Create favorite
    await prisma.favoriteTemplate.upsert({
      where: {
        userId_templateId: {
          userId,
          templateId,
        },
      },
      update: {},
      create: {
        userId,
        templateId,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Template added to favorites.",
    });
  } catch (error) {
    logger.error("Add favorite error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to add favorite template.",
    });
  }
};

// Remove template from favorites
export const removeFavorite = async (req, res) => {
  try {
    const { id: templateId } = req.params;
    const userId = req.user.id;

    await prisma.favoriteTemplate.deleteMany({
      where: {
        userId,
        templateId,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Template removed from favorites.",
    });
  } catch (error) {
    logger.error("Remove favorite error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to remove favorite template.",
    });
  }
};

// Fetch logged-in user's favorite templates
export const fetchFavoriteTemplates = async (req, res) => {
  try {
    const userId = req.user.id;

    const favorites = await prisma.favoriteTemplate.findMany({
      where: {
        userId,
        template: {
          isActive: true,
        },
      },
      include: {
        template: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const templates = favorites.map(({ template }) => {
      const { data } = supabase.storage
        .from("resume-templates")
        .getPublicUrl(template.filePath);

      return {
        ...template,
        fileUrl: data.publicUrl,
      };
    });

    return res.status(200).json({
      success: true,
      message: "Favorite templates fetched successfully.",
      templates,
    });
  } catch (error) {
    logger.error("Fetch favorite templates error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch favorite templates.",
    });
  }
};
