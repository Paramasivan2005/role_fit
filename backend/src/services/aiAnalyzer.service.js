import gemini from "../config/gemini.js";
import logger from "../config/logger.js";


const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function generateWithRetry(generateRequest, maxAttempts = 3) {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            return await generateRequest();
        } catch (error) {
            const status = Number(
                error?.status ??
                error?.code ??
                (() => {
                    try {
                        return JSON.parse(error?.message || "{}")?.error?.code;
                    } catch {
                        return 0;
                    }
                })()
            );

            const retryable = [408, 429, 500, 502, 503, 504].includes(status);

            if (!retryable || attempt === maxAttempts) {
                throw error;
            }

            const delay = 1000 * 2 ** (attempt - 1);
            console.warn(
                `Gemini returned ${status}. Retry ${attempt + 1}/${maxAttempts} in ${delay}ms.`
            );

            await sleep(delay);
        }
    }
}


const MODEL_NAME = "gemini-3.8-flash";

export const analyzeResume = async (ResumeText, jobDescription) => {
    if (!ResumeText?.trim()) {
        throw new Error("Resume Text is required")
    }

    if (!jobDescription?.trim()) {
        throw new Error("Job description is required")
    }

    const prompt = `
    You are an expert resume reviewer.

    Analyze the resume against the job description.

    RESUME:
    ${ResumeText}

    JOB DESCRIPTION:
    ${jobDescription}

    Return ONLY valid JSON with this exact structure:

    {
    "atsScore": 0,
    "summary": "...",
    "matchedKeywords": ["..."],
    "missingKeywords": ["..."],
    "strengths": ["..."],
    "improvements": [
        {
        "issue": "What needs improvement",
        "suggestion": "Why and how this text should improve",
        "originalText": "An exact, existing substring from the resume",
        "replacementText": "The improved version of that exact text"
        }
    ]
    }

    Rules:
    - atsScore must be an integer from 0 to 100.
    - originalText must match the resume text exactly.
    - Keep originalText within one paragraph.
    - replacementText must improve clarity and relevance to the job description.
    - Never invent skills, qualifications, projects, metrics, or experience.
    - Only suggest replacements supported by the candidate's actual resume.
    - Keep replacements concise to reduce layout changes.
    - Do not suggest a replacement if no safe, specific replacement can be made.
    - Keep the other response fields accurate and concise.
    - Return JSON only, without Markdown fences.
`;

    try {

        const response = await generateWithRetry(() =>
            gemini.models.generateContent({
                model: MODEL_NAME,
                contents: prompt,
            })
        );


        const responseText = response.text;

        if (!responseText) {
            throw new Error("Gemini returned an empty response")
        }

        const result = JSON.parse(responseText);

        if (
            typeof result.atsScore !== "number" ||
            result.atsScore < 0 ||
            result.atsScore > 100 ||
            !Array.isArray(result.matchedKeywords) ||
            !Array.isArray(result.missingKeywords) ||
            !Array.isArray(result.strengths) ||
            !Array.isArray(result.improvements)
        ) {
            throw new Error("Gemini returned an unexpected response format.");
        }

        return result;

    } catch (error) {
        console.error("Gemini API / Resume Analysis Error:", {
            message: error?.message,
            status: error?.status,
            code: error?.code,
            details: error?.details,
            stack: error?.stack,
        });

        logger.error("Resume analysis failed", {
            message: error?.message,
            status: error?.status,
            code: error?.code,
            details: error?.details,
            stack: error?.stack,
        });
        throw new Error("Unable to analyze the resume right now. Please try again.");
    }

}