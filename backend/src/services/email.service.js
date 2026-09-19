import { Resend } from "resend"
import { RESEND_API } from "../config/env.js";
import logger from "../config/logger.js"

const resend = new Resend(RESEND_API)

export const sendPasswordResetEmail = async ({ to, otp }) => {
    const { data, error } = await resend.emails.send({
        from: "RoleFit <onboarding@resend.dev>",
        to,
        subject: "Rolefit Password Reset",
        html: `
        <h2>Password Reset</h2>
        <p>Your RoleFit password reset OTP is:</p>

        <h1>${otp}</h1>

        <p>This OTP will expire in 10 minutes.</p>
        `,
    });

    if (error) {
        logger.error(error)
    }
    return data;
};