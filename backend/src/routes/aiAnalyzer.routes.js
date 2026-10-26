import { Router } from "express";
import { uploadResume } from "../middleware/resumeUpload.middleware.js";
import requireAuth from "../middleware/requireAuth.js";
import { analyzeResumeController, applyResumeImprovementsController, generateImprovedResumeController } from "../controllers/aiAnalyzer.controller.js";
import { getLatestResume } from "../controllers/resume.controller.js";

const router = Router();

router.post("/analyze-resume", uploadResume, analyzeResumeController);
router.post("/apply-improvements", uploadResume, applyResumeImprovementsController);
router.post("/generate-improved-resume", requireAuth, uploadResume, generateImprovedResumeController);
router.get("/latest-resume", getLatestResume);


export default router;