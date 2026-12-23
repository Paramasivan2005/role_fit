import axios from "axios";
import ENV from "../../config/env";

// Template CSS files (path-ah unga folder structure ku match pannunga)
import templateOneCss from "../../features/templates/template-one/TemplateOne.css?raw";
import templateTwoCss from "../../features/templates/template-two/TemplateTwo.css?raw";
import TemplateThreeCss from "../../features/templates/template-three/TemplateThree.css?raw";
// Capture the actual rendered resume pages (without editor / preview scaling).
export const captureResumePreview = () => {
    const pages = document.querySelectorAll(
        ".resume-preview-pages .resume-page",
    );

    if (!pages.length) {
        throw new Error("Resume preview is not ready yet.");
    }

    // outerHTML: .template-one / .template-two class and page wrapper rendum varum
    const html = Array.from(pages)
        .map((page) => page.outerHTML)
        .join("");

    // Class names veru veru (.template-one, .template-two) so rendaiyum serthu anuppalam.
    // @import remove pannurom, fonts backend la <link> la load aagum.
    const css = `${templateOneCss}\n${templateTwoCss}\n${TemplateThreeCss}`.replace(
        /@import\s+url\([^)]*\)\s*;?/gi,
        "",
    );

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
            },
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