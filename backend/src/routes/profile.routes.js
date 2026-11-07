import express from "express";

import { getProfile, updateProfile, uploadProfileImage, deleteAccount} from "../controllers/profile.controller.js";

import { uploadProfileImageMiddleware, } from "../middleware/profileUpload.middleware.js";

const router = express.Router();

router.get("/profile", getProfile);

router.put("/profile", updateProfile);

router.post("/profile/image", uploadProfileImageMiddleware, uploadProfileImage);

router.delete("/profile", deleteAccount);

export default router;
