import gemini from "../config/gemini.js";
import logger from "../config/logger.js";
import { performance } from "node:perf_hooks";
import { buildAnalyzeJobPrompt } from "../prompts/analyzeJob.prompt.js";

const MODEL_NAME = "gemini-3.5-flash-lite";
const MAX_ATTEMPTS = 3;
const MAX_JOB_TITLE_LENGTH = 200;
const MAX_COMPANY_NAME_LENGTH = 200;
const MAX_JOB_DESCRIPTION_LENGTH = 20000;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function measureGeminiAttempt(generateRequest, attempt) {
    const start = performance.now();

    console.log(`[AnalyzeJob] Attempt ${attempt} started`);

    try {
        const result = await generateRequest();
        const duration = (performance.now() - start) / 1000;

        console.log(
            `[AnalyzeJob] Attempt ${attempt} succeeded in ${duration.toFixed(2)}s`
        );

        return result;
    } catch (error) {
        const duration = (performance.now() - start) / 1000;

        console.error(
            `[AnalyzeJob] Attempt ${attempt} failed after ${duration.toFixed(2)}s`,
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

function isRetryableError(error) {
    const status = Number(
        error?.status ??
        error?.response?.status ??
        error?.cause?.status
    );

    return (
        [408, 429, 500, 502, 503, 504].includes(status) ||
        error?.name === "TimeoutError" ||
        error?.name === "AbortError" ||
        error?.message === "fetch failed" ||
        error?.cause?.message === "fetch failed"
    );
}

async function generateWithRetry(generateRequest, maxAttempts = MAX_ATTEMPTS) {
    const totalStart = performance.now();

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            const result = await measureGeminiAttempt(
                generateRequest,
                attempt
            );

            console.log(
                `[AnalyzeJob] Total request duration: ${(
                    (performance.now() - totalStart) / 1000
                ).toFixed(2)}s`
            );

            return result;
        } catch (error) {
            if (!isRetryableError(error) || attempt === maxAttempts) {
                logger.error("Analyze Job Gemini request failed", {
                    attempt,
                    status: error?.status,
                    message: error?.message,
                    code: error?.code,
                });

                throw error;
            }

            const delay = 1000 * 2 ** (attempt - 1);

            console.warn(
                `[AnalyzeJob] Temporary Gemini error. ` +
                `Retry ${attempt + 1}/${maxAttempts} in ${delay}ms.`
            );

            await sleep(delay);
        }
    }

    throw new Error("Job analysis failed after retries.");
}

function createValidationError(message) {
    const error = new Error(message);
    error.statusCode = 400;
    return error;
}

function validateJobInput({ jobTitle, companyName, jobDescription }) {
    if (
        typeof jobTitle !== "string" ||
        typeof companyName !== "string" ||
        typeof jobDescription !== "string"
    ) {
        throw createValidationError(
            "Job title, company name, and job description must be strings."
        );
    }

    const input = {
        jobTitle: jobTitle.trim(),
        companyName: companyName.trim(),
        jobDescription: jobDescription.trim(),
    };

    if (
        !input.jobTitle ||
        !input.companyName ||
        !input.jobDescription
    ) {
        throw createValidationError(
            "Job title, company name, and job description are required."
        );
    }

    if (
        input.jobTitle.length > MAX_JOB_TITLE_LENGTH ||
        input.companyName.length > MAX_COMPANY_NAME_LENGTH ||
        input.jobDescription.length > MAX_JOB_DESCRIPTION_LENGTH
    ) {
        throw createValidationError(
            "Job title must be at most 200 characters, company name at most 200 characters, and job description at most 20000 characters."
        );
    }

    return input;
}

function isObject(value) {
    return (
        value !== null &&
        typeof value === "object" &&
        !Array.isArray(value)
    );
}

function validateAnalysisResult(result) {
    if (!isObject(result)) {
        throw new Error("Gemini returned an invalid JSON object.");
    }

    if (!Array.isArray(result.requiredSkills)) {
        throw new Error("Invalid requiredSkills format.");
    }

    for (const skill of result.requiredSkills) {
        if (
            !isObject(skill) ||
            typeof skill.name !== "string" ||
            typeof skill.category !== "string" ||
            typeof skill.importance !== "string" ||
            typeof skill.proficiencyLevel !== "string" ||
            typeof skill.reason !== "string" ||
            typeof skill.evidence !== "string" ||
            typeof skill.evidenceType !== "string" ||
            typeof skill.learningPriority !== "string" ||
            typeof skill.learningRecommendation !== "string"
        ) {
            throw new Error("Gemini returned an invalid skill object.");
        }
    }

    const expectations = result.jobExpectations;

    if (
        !isObject(expectations) ||
        !Array.isArray(expectations.responsibilities) ||
        !Array.isArray(expectations.experienceRequirements) ||
        !Array.isArray(expectations.educationRequirements) ||
        !Array.isArray(expectations.expectedProjects) ||
        !Array.isArray(expectations.communicationExpectations) ||
        !Array.isArray(expectations.problemSolvingExpectations)
    ) {
        throw new Error("Invalid jobExpectations format.");
    }

    for (const key of [
        "responsibilities",
        "experienceRequirements",
        "educationRequirements",
    ]) {
        for (const item of expectations[key]) {
            if (
                !isObject(item) ||
                typeof item.requirement !== "string" &&
                typeof item.description !== "string" ||
                typeof item.evidenceType !== "string"
            ) {
                throw new Error(
                    `Invalid job expectation object: ${key}`
                );
            }
        }
    }

    for (const project of expectations.expectedProjects) {
        if (
            !isObject(project) ||
            typeof project.projectIdea !== "string" ||
            !Array.isArray(project.skillsPractised) ||
            typeof project.whyItMatters !== "string" ||
            typeof project.evidenceType !== "string"
        ) {
            throw new Error("Invalid expected project object.");
        }
    }

    for (const key of [
        "communicationExpectations",
        "problemSolvingExpectations",
    ]) {
        if (
            !expectations[key].every(
                (item) => typeof item === "string"
            )
        ) {
            throw new Error(`Invalid ${key} format.`);
        }
    }

    const interview = result.interviewPreparation;

    if (!isObject(interview)) {
        throw new Error("Invalid interviewPreparation format.");
    }

    const interviewArrays = [
        "technicalQuestions",
        "codingQuestions",
        "scenarioQuestions",
        "hrQuestions",
        "companySpecificQuestions",
    ];

    for (const key of interviewArrays) {
        if (!Array.isArray(interview[key])) {
            throw new Error(`Invalid interview section: ${key}`);
        }
    }

    for (const question of interview.technicalQuestions) {
        if (
            !isObject(question) ||
            typeof question.question !== "string" ||
            typeof question.topic !== "string" ||
            typeof question.difficulty !== "string" ||
            typeof question.answer !== "string" ||
            !Array.isArray(question.keyPoints)
        ) {
            throw new Error("Invalid technical interview question.");
        }
    }

    for (const question of interview.codingQuestions) {
        if (
            !isObject(question) ||
            typeof question.question !== "string" ||
            typeof question.topic !== "string" ||
            typeof question.difficulty !== "string" ||
            typeof question.approach !== "string" ||
            typeof question.solution !== "string" ||
            typeof question.language !== "string" ||
            typeof question.timeComplexity !== "string" ||
            typeof question.spaceComplexity !== "string" ||
            typeof question.explanation !== "string"
        ) {
            throw new Error("Invalid coding interview question.");
        }
    }

    for (const question of interview.scenarioQuestions) {
        if (
            !isObject(question) ||
            typeof question.question !== "string" ||
            typeof question.answer !== "string" ||
            typeof question.reasoning !== "string"
        ) {
            throw new Error("Invalid scenario interview question.");
        }
    }

    for (const question of interview.hrQuestions) {
        if (
            !isObject(question) ||
            typeof question.question !== "string" ||
            typeof question.sampleAnswer !== "string" ||
            typeof question.guidance !== "string"
        ) {
            throw new Error("Invalid HR interview question.");
        }
    }

    if (typeof interview.companySpecificLimitations !== "string") {
        throw new Error("Invalid company-specific limitations.");
    }

    const roadmap = result.roadmap;

    if (
        !isObject(roadmap) ||
        !Number.isInteger(roadmap.estimatedWeeks) ||
        roadmap.estimatedWeeks < 1 ||
        !Array.isArray(roadmap.assumptions) ||
        !Array.isArray(roadmap.phases)
    ) {
        throw new Error("Invalid roadmap format.");
    }

    for (const phase of roadmap.phases) {
        if (
            !isObject(phase) ||
            !Number.isInteger(phase.week) ||
            typeof phase.title !== "string" ||
            !Array.isArray(phase.learningObjectives) ||
            !Array.isArray(phase.topics) ||
            !Array.isArray(phase.dailyTasks) ||
            !Array.isArray(phase.practiceExercises) ||
            !(typeof phase.miniProject === "string" ||
                phase.miniProject === null) ||
            !Array.isArray(phase.completionCriteria)
        ) {
            throw new Error("Invalid roadmap phase.");
        }

        for (const topic of phase.topics) {
            if (
                !isObject(topic) ||
                typeof topic.name !== "string" ||
                !Array.isArray(topic.subtopics)
            ) {
                throw new Error("Invalid roadmap topic.");
            }
        }

        for (const task of phase.dailyTasks) {
            if (
                !isObject(task) ||
                !Number.isInteger(task.day) ||
                typeof task.task !== "string" ||
                !Number.isInteger(task.estimatedMinutes) ||
                task.estimatedMinutes < 0
            ) {
                throw new Error("Invalid roadmap daily task.");
            }
        }
    }

    return result;
}

export const analyzeJob = async ({
    jobTitle,
    companyName,
    jobDescription,
}) => {
    // Validate before making any paid API request.
    const input = validateJobInput({
        jobTitle,
        companyName,
        jobDescription,
    });

    const prompt = buildAnalyzeJobPrompt(input);
    const start = performance.now();

    try {
        const response = await generateWithRetry(() =>
            gemini.models.generateContent({
                model: MODEL_NAME,
                contents: prompt,
                config: {
                    responseMimeType: "application/json",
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
            throw new Error("Gemini returned an empty response.");
        }

        let result;

        try {
            result = JSON.parse(responseText);
        } catch {
            throw new Error("Gemini returned invalid JSON.");
        }

        const validatedResult = validateAnalysisResult(result);

        console.log(
            `[AnalyzeJob] Analysis completed in ${(
                (performance.now() - start) / 1000
            ).toFixed(2)}s`
        );

        return validatedResult;
    } catch (error) {
        logger.error("Job analysis failed", {
            message: error?.message,
            status: error?.status,
            code: error?.code,
            stack: error?.stack,
        });

        throw error;
    }
};
