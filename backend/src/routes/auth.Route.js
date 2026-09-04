import { Router } from "express";
import { Signup, Login, Logout,GetMe } from "../controllers/auth.Controller.js";
import { protect } from "../middleware/auth.middleware.js"

const router = Router();

router.post("/signup", Signup);
router.post("/login", Login);
router.get("/me", protect, GetMe);
router.post("/logout", Logout);

export default router;