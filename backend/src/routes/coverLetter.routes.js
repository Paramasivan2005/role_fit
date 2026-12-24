import express from "express";
import { generateCoverLetterController } from "../controllers/coverLetter.controller.js";
import requireAuth from "../middleware/requireAuth.js";

const router = express.Router();

router.post("/generate", requireAuth, generateCoverLetterController);

export default router;
