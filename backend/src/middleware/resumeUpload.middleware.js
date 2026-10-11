import multer from "multer";
import logger from "../config/logger.js";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 1,
  },

  fileFilter: (req, file, callback) => {
    const allowedExtensions = /\.(pdf|docx)$/i;

    if (!allowedExtensions.test(file.originalname)) {
      return callback(
        new Error("Only PDF and DOCX resumes are supported.")
      );
    }

    callback(null, true);
  },
});

export const uploadResume = (req, res, next) => {
  upload.single("resume")(req, res, (error) => {
    if (!error) {
      return next();
    }

    logger.warn("Resume upload rejected", {
      message: error.message,
    });

    if (error instanceof multer.MulterError) {
      const message =
        error.code === "LIMIT_FILE_SIZE"
          ? "Resume file must be 5 MB or smaller."
          : "Resume upload failed. Please try again.";

      return res.status(400).json({
        success: false,
        message,
      });
    }

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  });
};