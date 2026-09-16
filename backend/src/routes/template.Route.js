import express from "express"
import { fetchTemplates } from "../controllers/template.Controller.js"

const router = express.Router();

router.get("/api/templates", fetchTemplates)

export default router;