import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectRedis } from "./config/redis.js"

import { PORT } from "./config/env.js";
import "./config/db.js";
import logger from "./config/logger.js";
import templateRoute from "./routes/template.Route.js"
import emailRoute from "./routes/email.Route.js"
import profileRoute from "./routes/profile.routes.js"
import aiAnalyzerRoute from "./routes/aiAnalyzer.routes.js";

import { toNodeHandler } from "better-auth/node";
import { auth } from "./config/auth.js";

const app = express();

// Trust Render's reverse proxy
app.set("trust proxy", 1);

const corsOptions = {
  origin: [
    "https://role-fit-five.vercel.app",
    "http://localhost:5173",
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));

// Better Auth MUST come before body parsing
app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/", templateRoute)
app.use("/", emailRoute)
app.use("/api/ai-analyzer", aiAnalyzerRoute);
app.use("/api", profileRoute)

const startServer = async (req, res) => {
  try {
    await connectRedis();

    app.listen(PORT, () => {
      logger.info(`server is running on port ${PORT}`)
    });
  } catch (error) {
    logger.error("server startup error: ", error)
    process.exit(1);
  }
};

startServer();