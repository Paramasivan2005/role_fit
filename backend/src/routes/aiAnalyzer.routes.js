import { Router } from "express";
import { uploadResume } from "../middleware/resumeUpload.middleware.js";
import { analyzeResumeController, applyResumeImprovementsController, generateImprovedResumeController } from "../controllers/aiAnalyzer.controller.js";

const router = Router();

router.post("/analyze-resume", uploadResume, analyzeResumeController);
router.post("/apply-improvements", uploadResume, applyResumeImprovementsController);
router.post("/generate-improved-resume", uploadResume, generateImprovedResumeController);

export default router;