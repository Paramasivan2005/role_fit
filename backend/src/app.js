import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import "./config/db.js";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./config/auth.js";

import templateRoute from "./routes/template.Route.js";
import emailRoute from "./routes/email.Route.js";
import profileRoute from "./routes/profile.routes.js";
import aiAnalyzerRoute from "./routes/aiAnalyzer.routes.js";
import analyzeJobRoutes from "./routes/analyzeJob.routes.js";
import notificationRoutes from "./routes/notification.Route.js";
import manualResumeRoutes from "./routes/manualResume.routes.js";
import coverLetterRoutes from "./routes/coverLetter.routes.js";

const app = express();

// Trust Render's reverse proxy
app.set("trust proxy", 1);

const corsOptions = {
  origin: [
    "https://role-fit.site",
    "http://localhost:5173",
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));

// Better Auth MUST come before body parsing
app.all("/api/auth/*splat", toNodeHandler(auth));

// Manual Resume Export
app.use(
  "/api/manual-resume",
  express.json({ limit: "3mb" }),
  manualResumeRoutes
);

// General body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Existing Routes
app.use("/", templateRoute);
app.use("/", emailRoute);
app.use("/api/ai-analyzer", aiAnalyzerRoute);
app.use("/api", profileRoute);
app.use("/api/analyze-job", analyzeJobRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/cover-letter", coverLetterRoutes);

export default app;
