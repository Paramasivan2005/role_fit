import express, { Router } from "express";
import { clerkWebhook } from "../controllers/oauth.controller.js";


const router = Router();

router.post("/google/auth", express.raw({ type: "application/json"}),
    clerkWebhook
)

export default router;