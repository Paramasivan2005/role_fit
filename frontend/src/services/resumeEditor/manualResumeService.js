
import axios from "axios";
import ENV from "../../config/env";

// Capture the actual rendered resume, excluding the editor and preview scaling.

import templateCss from "../../features/templates/template-one/TemplateOne.css?raw";
// ↑ un folder structure ku match panni path maathunga

export const captureResumePreview = () => {
    const pages = document.querySelectorAll(
        ".resume-preview-pages .resume-page"
    );

    if (!pages.length) {
        throw new Error("Resume preview is not ready yet.");
    }

    // outerHTML nu use pannunga, so .template-one class um padding um ulla page wrapper um poganum
    const html = Array.from(pages)
        .map((page) => page.outerHTML)
        .join("");

    // @import ah remove pannunga (font ah backend la <link> la load pannuvom)
    const css = templateCss.replace(/@import\s+url\([^)]*\)\s*;?/gi, "");

    return { html, css };
};


export const exportManualResumePdf = async ({ html, css }) => {
    try {
        const response = await axios.post(
            `${ENV.API_URL}/api/manual-resume/export/pdf`,
            { html, css },
            {
                withCredentials: true,
                responseType: "blob",
            }
        );

        const pdfBlob = new Blob([response.data], {
            type: "application/pdf",
        });

        const downloadUrl = window.URL.createObjectURL(pdfBlob);

        const link = document.createElement("a");
        link.href = downloadUrl;
        link.download = "RoleFit-Resume.pdf";

        document.body.appendChild(link);
        link.click();
        link.remove();

        window.URL.revokeObjectURL(downloadUrl);

        return true;
    } catch (error) {
        let message = "Unable to export resume PDF.";

        if (error.response?.data instanceof Blob) {
            try {
                const errorText = await error.response.data.text();
                const errorData = JSON.parse(errorText);
                message = errorData.message || message;
            } catch {
                // Keep the default error message.
            }
        } else {
            message = error.response?.data?.message || error.message || message;
        }

        throw new Error(message);
    }
};
