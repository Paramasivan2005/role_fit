import { Router } from "express";
import { analyzeJobController, getJobAnalysisHistoryController, getJobAnalysisByIdController, deleteJobAnalysisController } from "../controllers/analyzeJob.controller.js";

const router = Router();

// POST /api/analyze-job/analyze
router.post("/analyze", analyzeJobController);

// GET /api/analyze-job/history
router.get("/history", getJobAnalysisHistoryController);

// GET /api/analyze-job/:id
router.get("/:id", getJobAnalysisByIdController);

// DELETE /api/analyze-job/:id
router.delete("/:id", deleteJobAnalysisController);

export default router;
