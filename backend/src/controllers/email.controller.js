import crypto from "crypto"
import prisma from "../config/prisma.js";
import { sendPasswordResetEmail } from "../services/email.service.js";
import logger from "../config/logger.js";
import { hashPassword } from "better-auth/crypto";

// forget password controller
export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await prisma.user.findUnique({
            where: { email },
        })

        if (!user) {
            return res.status(404).json({
                message: "user not found",
            });
        }

        const otp = crypto.randomInt(100000, 1000000).toString();

        const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

        await prisma.passwordReset.create({
            data: {
                email,
                otp,
                expiresAt,
            },
        });

        await sendPasswordResetEmail({
            to: email,
            otp,
        });

        return res.status(200).json({
            message: "Password reset OTP sent successfully",
        });
    } catch (error) {
        logger.error(error);
        return res.status(500).json({
            message: "Failed to send password reset email",
        });
    }
}

// verify-otp controller
export const verifyOTP = async (req, res) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return res.status(400).json({
                message: "Email and OTP are required"
            });
        }

        const passwordReset = await prisma.passwordReset.findFirst({
            where: {
                email,
                otp,
            },

            orderBy: {
                createdAt: "desc",
            },
        })

        if (!passwordReset) {
            return res.status(400).json({
                message: "Invalid OTP",
            })
        }

        if (passwordReset.expiresAt < new Date()) {
            return res.status(400).json({
                message: "OTP has expired",
            });
        }

        // Generate secure reset token
        const resetToken = crypto.randomBytes(32).toString("hex");

        // Mark OTP as verified and store reset token
        await prisma.passwordReset.update({
            where: {
                id: passwordReset.id,
            },
            data: {
                verified: true,
                resetToken,
            },
        });

        return res.status(200).json({
            message: "OTP verified successfully",
            resetToken,
        });

    } catch (error) {
        logger.error(error);

        return res.status(500).json({
            message: "Failed to verify OTP",
        });
    }
}

// resendOTP controller with 1 minute cooldown functionality for security
export const resendOTP = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                message: "Email is required",
            })
        };

        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            return res.status(404).json({
                message: "User Not Found",
            })
        }

        // find latest OTP
        const latestOTP = await prisma.passwordReset.findFirst({
            where: {
                email,
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        // 1 minute cooldown
        if (latestOTP) {
            const oneMinute = 60 * 1000;

            const timePassed = Date.now() - latestOTP.createdAt.getTime();

            if (timePassed < oneMinute) {
                const remainingSecond = Math.ceil((oneMinute - timePassed) / 1000);

                return res.status(429).json({
                    message: `Please wait ${remainingSecond} seconds before requesting another OTP`,
                    remainingSecond,
                });
            }
        }

        const otp = crypto.randomInt(100000, 1000000).toString();

        const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

        await prisma.passwordReset.create({
            data: {
                email,
                otp,
                expiresAt,
            },
        })

        await sendPasswordResetEmail({
            to: email,
            otp,
        })

        return res.status(200).json({
            message: "New OTP sent successfully",
        });

    } catch (error) {
        logger.error(error);

        return res.status(500).json({
            message: "Failed to resend OTP",
        });
    }
}

// resetPassword controller
export const resetPassword = async (req, res) => {
    try {
        const { email, resetToken, newPassword } = req.body;

        if (!email || !resetToken || !newPassword) {
            return res.status(400).json({
                message: "Email, reset token and new password are required",
            });
        }

        if (newPassword.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters",
            });
        }

        // Find verified password reset request
        const passwordReset = await prisma.passwordReset.findFirst({
            where: {
                email,
                resetToken,
                verified: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        if (!passwordReset) {
            return res.status(400).json({
                message: "Invalid or expired reset token",
            });
        }

        // Check expiry
        if (passwordReset.expiresAt < new Date()) {
            return res.status(400).json({
                message: "Reset token has expired",
            });
        }

        // Find user
        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        // Hash password using Better Auth's password hashing
        const hashedPassword = await hashPassword(newPassword);

        // Update Better Auth credential account
        const account = await prisma.account.findFirst({
            where: {
                userId: user.id,
                providerId: "credential",
            },
        });

        if (!account) {
            return res.status(400).json({
                message: "Password account not found",
            });
        }

        await prisma.account.update({
            where: {
                id: account.id,
            },
            data: {
                password: hashedPassword,
            },
        });

        // Delete used reset token
        await prisma.passwordReset.delete({
            where: {
                id: passwordReset.id,
            },
        });

        return res.status(200).json({
            message: "Password reset successfully",
        });

    } catch (error) {
        logger.error(error);

        return res.status(500).json({
            message: "Failed to reset password",
        });
    }
};