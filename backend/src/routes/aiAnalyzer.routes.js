import { Router } from "express";
import { uploadResume } from "../middleware/resumeUpload.middleware.js";
import { analyzeResumeController, applyResumeImprovementsController } from "../controllers/aiAnalyzer.controller.js";

const router = Router();

router.post("/analyze-resume", uploadResume, analyzeResumeController);
router.post("/apply-improvements", uploadResume, applyResumeImprovementsController);

export default router;