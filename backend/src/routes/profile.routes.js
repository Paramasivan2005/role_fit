import express from "express";

import { getProfile, updateProfile, uploadProfileImage, } from "../controllers/profile.controller.js";

import { uploadProfileImageMiddleware, } from "../middleware/profileUpload.middleware.js";

const router = express.Router();

router.get("/profile", getProfile);

router.put("/profile", updateProfile);

router.post("/profile/image", uploadProfileImageMiddleware, uploadProfileImage);

export default router;
