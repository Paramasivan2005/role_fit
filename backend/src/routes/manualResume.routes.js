import express from "express";
import { exportResumePdf } from "../controllers/manualResume.controller.js";

const router = express.Router();

router.post("/export/pdf", exportResumePdf)

export default router;