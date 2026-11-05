import express from "express";
import { fetchTemplates } from "../controllers/template.Controller.js";
import { addFavorite, removeFavorite, fetchFavoriteTemplates, } from "../controllers/favoriteTemplate.Controller.js";
import requireAuth from "../middleware/requireAuth.js";
import { getAllResumes } from "../controllers/resume.controller.js";

const router = express.Router();

// Public templates
router.get("/api/templates", fetchTemplates);

// Authenticated favorites
router.post("/api/templates/:id/favorite", requireAuth, addFavorite);

router.delete("/api/templates/:id/favorite", requireAuth, removeFavorite);

router.get("/api/templates/favorites", requireAuth, fetchFavoriteTemplates);

router.get("/api/resumes", requireAuth, getAllResumes);

export default router;