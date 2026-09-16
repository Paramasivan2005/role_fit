import { getAllTemplates } from "../services/template.service.js";
import logger from "../config/logger.js"

export const fetchTemplates = async (req, res) => {
  try {
    const templates = await getAllTemplates();

    return res.status(200).json({
      success: true,
      message: "Templates fetched successfully",
      templates,
    });
  } catch (error) {
    logger.error("Fetch templates error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch templates",
    });
  }
};