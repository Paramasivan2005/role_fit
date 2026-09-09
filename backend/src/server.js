import express from "express";
import cors from "cors";
import { PORT } from "./config/env.js";
import "./config/db.js";
import logger from "./config/logger.js";
import authRoute from "./routes/auth.Route.js";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./config/auth.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Better Auth route MUST come before express.json()
app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/", authRoute);

app.listen(PORT, () => {
  logger.info(`server is running on localhost:${PORT}`);
});