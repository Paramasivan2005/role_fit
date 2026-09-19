import express from "express"
import { forgotPassword, verifyOTP, resendOTP, resetPassword } from "../controllers/email.controller.js"

const router = express.Router();

router.post("/forget-password", forgotPassword);
router.post("/verify-otp", verifyOTP);
router.post("/resend-otp", resendOTP);
router.post("/reset-password", resetPassword);

export default router;