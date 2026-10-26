import gemini from "../config/gemini.js";
import logger from "../config/logger.js";
import { performance } from "node:perf_hooks";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function measureGeminiAttempt(generateRequest, attempt) {
    const start = performance.now();

    console.log(`[Gemini] Attempt ${attempt} started`);

    try {
        const result = await generateRequest();
        const duration = (performance.now() - start) / 1000;

        console.log(
            `[Gemini] Attempt ${attempt} succeeded in ${duration.toFixed(2)}s`
        );

        return result;
    } catch (error) {
        const duration = (performance.now() - start) / 1000;

        console.error(
            `[Gemini] Attempt ${attempt} failed after ${duration.toFixed(2)}s`,
            {
                status: error?.status,
                message: error?.message,
                cause: error?.cause?.message,
                code: error?.cause?.code,
            }
        );

        throw error;
    }
}


async function generateWithRetry(generateRequest, maxAttempts = 3) {
    const totalStart = performance.now();

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            const result = await measureGeminiAttempt(
                generateRequest,
                attempt
            );

            console.log(
                `[Gemini] Total request duration: ${(
                    (performance.now() - totalStart) / 1000
                ).toFixed(2)}s`
            );

            return result;
        } catch (error) {
            const status = Number(
                error?.status ??
                error?.response?.status ??
                error?.cause?.status
            );

            const isRetryable =
                [408, 429, 500, 502, 503, 504].includes(status) ||
                error?.name === "TimeoutError" ||
                error?.name === "AbortError" ||
                error?.message === "fetch failed" ||
                error?.cause?.message === "fetch failed";

            if (!isRetryable || attempt === maxAttempts) {
                console.error(
                    `[Gemini] Request failed after ${(
                        (performance.now() - totalStart) / 1000
                    ).toFixed(2)}s`,
                    {
                        attempt,
                        status,
                        message: error?.message,
                    }
                );

                throw error;
            }

            const delay = 1000 * (2 ** (attempt - 1));

            console.warn(
                `[Gemini] Status ${status || "network/timeout error"}. ` +
                `Retry ${attempt + 1}/${maxAttempts} in ${delay}ms.`
            );

            await sleep(delay);
        }
    }
}


const MODEL_NAME = "gemini-3.5-flash-lite";


export const analyzeResume = async (ResumeText, jobDescription) => {
    if (!ResumeText?.trim()) {
        throw new Error("Resume Text is required");
    }

    if (!jobDescription?.trim()) {
        throw new Error("Job description is required");
    }

    const prompt = `
        You are an expert resume reviewer and ATS optimization specialist.

        Analyze the complete resume against the complete job description.
        Evaluate the actual evidence in the resume. Never invent candidate
        skills, qualifications, experience, achievements, or metrics.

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
                    "issue": "...",
                    "suggestion": "...",
                    "originalText": "...",
                    "replacementText": "..."
                }
            ]
        }

        SCORING RUBRIC:

        Calculate the score using these fixed category weights:

        1. Relevant keyword coverage: 35 points
        2. Required technical skills: 25 points
        3. Relevant experience and projects: 20 points
        4. Education and qualifications: 10 points
        5. Resume structure and readability: 10 points

        The maximum total is 100 points.

        SCORING RULES:
        - Evaluate each category independently using its assigned weight.
        - Award points according to the evidence actually present in the resume.
        - The final atsScore must be the sum of the five category scores,
        rounded to the nearest integer.
        - Use the same rubric for every resume analysis.
        - Identify distinct requirements in the job description.
        - Count a keyword as matched only when the resume provides relevant
        evidence for that keyword or skill.
        - Do not reward repeated occurrences of the same keyword.
        - Consider synonyms and equivalent technology names when appropriate.
        - Distinguish mandatory requirements from preferred qualifications.
        - Do not assume a skill is present merely because it appears in the
        job description.
        - Do not increase the score just because the resume has been edited.
        - Increase the score only when the updated resume provides stronger,
        relevant evidence for the job requirements.
        - Evaluate the resume supplied in this request independently.
        Do not assume previous analysis results or improvements were applied.
        - Do not penalize legitimate resume content solely because it is
        unrelated to the target job.
        - Never fabricate qualifications to improve the score.

        ANALYSIS RULES:
        - Analyze the entire resume and job description.
        - Keep matchedKeywords and missingKeywords accurate and relevant.
        - Include important missing mandatory skills in missingKeywords.
        - Do not include a skill in matchedKeywords without supporting evidence.
        - Identify genuine strengths supported by the resume.
        - Keep the summary concise and specific to the target role.
        - Avoid duplicate keywords and repetitive recommendations.

        IMPROVEMENT GENERATION RULES:
        - Identify all distinct, relevant and actionable opportunities.
        - Do not arbitrarily limit improvements to three suggestions.
        - Review important job requirements and determine whether the resume
        demonstrates each requirement clearly, partially, or not at all.
        - Cover relevant sections such as:
        1. Professional Summary
        2. Technical Skills
        3. Work Experience
        4. Projects
        5. Education
        6. Certifications and Achievements, when applicable.
        - Prioritize improvements that strengthen genuine alignment with the JD.
        - Improve weak descriptions, clarity, grammar, action verbs and
        explanations of existing technical work.
        - Do not create suggestions solely to increase the number of results.
        - Do not suggest adding a missing skill as existing experience.
        - A missing keyword does not automatically require a text replacement.

        ORIGINAL TEXT RULES:
        - Every originalText must be an exact substring of the supplied resume.
        - Preserve its original spelling, punctuation and capitalization.
        - Keep originalText within one paragraph or one coherent resume item.
        - Do not combine text from separate resume sections.
        - Each replacementText must be a suitable replacement for originalText.
        - Preserve the candidate's actual meaning and experience.
        - Keep replacements concise where possible.
        - Make replacements professional, grammatically correct and ATS-friendly.
        - Never invent responsibilities, skills, projects, certifications,
        achievements, dates or measurable results.
        - Do not claim the candidate used a technology unless the resume
        supports that claim.
        - If no safe replacement is possible, do not generate that improvement.

        OUTPUT RULES:
        - atsScore must be an integer between 0 and 100.
        - improvements must always be an array.
        - Every improvement must contain issue, suggestion, originalText,
        and replacementText as strings.
        - matchedKeywords, missingKeywords and strengths must be arrays.
        - Return a valid JSON object only.
        - Do not include Markdown fences, comments or additional explanations.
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


        const responseText = response.text?.trim();

        if (!responseText) {
            throw new Error("Gemini returned an empty response");
        }

        const result = JSON.parse(responseText);

        if (
            typeof result.atsScore !== "number" ||
            !Number.isInteger(result.atsScore) ||
            result.atsScore < 0 ||
            result.atsScore > 100 ||
            typeof result.summary !== "string" ||
            !Array.isArray(result.matchedKeywords) ||
            !Array.isArray(result.missingKeywords) ||
            !Array.isArray(result.strengths) ||
            !Array.isArray(result.improvements)
        ) {
            throw new Error(
                "Gemini returned an unexpected response format."
            );
        }

        for (const improvement of result.improvements) {
            if (
                typeof improvement.issue !== "string" ||
                typeof improvement.suggestion !== "string" ||
                typeof improvement.originalText !== "string" ||
                typeof improvement.replacementText !== "string"
            ) {
                throw new Error(
                    "Gemini returned an invalid improvement format."
                );
            }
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

        throw new Error(
            "Unable to analyze the resume right now. Please try again."
        );
    }
};


export const generateImprovedResume = async (
    resumeText,
    jobDescription,
    improvements = []
) => {
    if (!resumeText?.trim()) {
        throw new Error("Resume text is required.");
    }

    if (!jobDescription?.trim()) {
        throw new Error("Job description is required.");
    }

    const prompt = `
        You are an expert resume writer specializing in ATS-friendly resumes.

        Create a complete, improved resume using the candidate's existing resume
        and the target job description.

        ORIGINAL RESUME:
        ${resumeText}

        JOB DESCRIPTION:
        ${jobDescription}

        USER-APPROVED IMPROVEMENTS:
        ${JSON.stringify(improvements)}

        RULES:
        - Preserve the candidate's real name and contact information.
        - Preserve actual education, skills, projects, and work experience.
        - Apply the user-approved improvements where relevant.
        - Improve clarity, grammar, action verbs, and ATS keyword alignment.
        - Never invent skills, qualifications, achievements, dates, or metrics.
        - Never add a missing keyword as a claimed skill unless the original resume
        supports that claim.
        - Do not include explanations, comments, or an ATS score in the resume.
        - Use a clean, single-column layout.
        - Use these section headings where applicable:
        Professional Summary
        Technical Skills
        Work Experience
        Projects
        Education
        Certifications
        Achievements
        - Keep relevant original information even if it does not match the job
        description perfectly.
        - Do not create empty sections.
        - Return the complete resume as plain text.
        - Put each section heading on its own line.
        - Put each bullet point on a separate line starting with "- ".
        - Return only the resume text, without Markdown code fences.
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


        const improvedResume = response.text?.trim();

        if (!improvedResume) {
            throw new Error("Gemini returned an empty improved resume.");
        }

        return improvedResume;
    } catch (error) {
        logger.error("Improved resume generation failed", {
            message: error?.message,
            status: error?.status,
            stack: error?.stack,
        });

        throw new Error(
            "Unable to generate the improved resume. Please try again."
        );
    }
};