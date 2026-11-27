
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../config/auth.js";

import { validatePdfPayload } from "../validators/manualResume.validator.js";
import { generateResumePdf } from "../services/manualResume/pdf.service.js";

export const exportResumePdf = async (req, res) => {
    try {
        const session = await auth.api.getSession({
            headers: fromNodeHeaders(req.headers)
        });

        if (!session?.user) {
            return res.status(401).json({
                success: false,
                message: "Authentication required."
            });
        }

        const { html, css } = validatePdfPayload(req.body);

        const pdfBuffer = await generateResumePdf({ html, css });

        res.setHeader("Content-Type", "application/pdf");
        res.setHeader(
            "Content-Disposition",
            'attachment; filename="RoleFit-Resume.pdf"'
        );
        res.setHeader("Content-Length", pdfBuffer.length);

        return res.status(200).send(pdfBuffer);
    } catch (error) {
        console.error("Resume PDF export error:", error);

        if (
            error.message?.includes("required") ||
            error.message?.includes("too large") ||
            error.message?.includes("invalid") ||
            error.message?.includes("Invalid CSS")
        ) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to generate resume PDF."
        });
    }
};
