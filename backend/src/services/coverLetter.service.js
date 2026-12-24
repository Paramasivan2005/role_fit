
import gemini from "../config/gemini.js";
import logger from "../config/logger.js";
import { performance } from "node:perf_hooks";

// Use the same model as the existing AI Analyzer.
const MODEL_NAME = "gemini-3.5-flash-lite";

const sleep = (ms) =>
    new Promise((resolve) => setTimeout(resolve, ms));

// Retry Gemini requests for temporary failures.
async function generateWithRetry(generateRequest, maxAttempts = 3) {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        const start = performance.now();

        try {
            logger.info(`Cover letter Gemini attempt ${attempt} started`);

            const result = await generateRequest();

            logger.info("Cover letter Gemini request succeeded", {
                attempt,
                duration: `${(
                    (performance.now() - start) / 1000
                ).toFixed(2)}s`,
            });

            return result;
        } catch (error) {
            const status = Number(
                error?.status ??
                error?.response?.status ??
                error?.cause?.status
            );

            const retryable =
                [408, 429, 500, 502, 503, 504].includes(status) ||
                error?.name === "TimeoutError" ||
                error?.name === "AbortError" ||
                error?.message === "fetch failed" ||
                error?.cause?.message === "fetch failed";

            logger.error("Cover letter Gemini attempt failed", {
                attempt,
                status,
                message: error?.message,
            });

            if (!retryable || attempt === maxAttempts) {
                throw error;
            }

            await sleep(1000 * 2 ** (attempt - 1));
        }
    }
}

// Generate personalized cover letter.
export const generateCoverLetter = async ({
    fullName,
    jobTitle,
    companyName,
    jobDescription,
    skills,
    experience,
}) => {
    if (!fullName?.trim() || !jobTitle?.trim() ||
        !companyName?.trim() || !jobDescription?.trim()) {
        throw new Error("Required cover letter information is missing.");
    }

    const prompt = `
        You are an expert professional cover letter writer.

        Your task is to generate a personalized, professional,
        ATS-friendly cover letter for a job application.

        CANDIDATE INFORMATION:
        Name: ${fullName}
        Skills: ${skills?.trim() || "Not provided"}
        Experience and Projects: ${experience?.trim() || "Not provided"}

        JOB INFORMATION:
        Job Title: ${jobTitle}
        Company: ${companyName}

        JOB DESCRIPTION:
        ${jobDescription}

        INSTRUCTIONS:

        1. Write a professional cover letter tailored to the job description.
        2. Address the company and target position naturally.
        3. Highlight relevant skills matching the job requirements.
        4. Connect the candidate's actual projects and experience
        to the responsibilities of the role.
        5. Explain why the candidate is interested in the opportunity.
        6. Use natural, confident and professional English.
        7. Maintain a concise length of approximately 250-350 words.
        8. Use ATS-friendly terminology naturally.
        9. Do not repeat the entire job description.
        10. Never invent work experience, qualifications, projects,
            achievements, certifications or measurable results.
        11. If experience is not provided, position the candidate
            honestly using the available skills and information.
        12. Avoid generic and exaggerated statements.
        13. Do not include Markdown code fences.
        14. Return only the complete cover letter.
        15. Do not invent contact information or dates.

        Generate the cover letter now.
        `;

    try {
        const response = await generateWithRetry(() =>
            gemini.models.generateContent({
                model: MODEL_NAME,
                contents: prompt,
                config: {
                    httpOptions: {
                        timeout: 45000,
                        retryOptions: {
                            attempts: 1,
                        },
                    },
                },
            })
        );

        const coverLetter = response.text?.trim();

        if (!coverLetter) {
            throw new Error("Gemini returned an empty cover letter.");
        }

        return coverLetter;
    } catch (error) {
        logger.error("Cover letter generation failed", {
            message: error?.message,
            status: error?.status,
            stack: error?.stack,
        });

        throw new Error(
            "Unable to generate your cover letter right now. Please try again."
        );
    }
};
