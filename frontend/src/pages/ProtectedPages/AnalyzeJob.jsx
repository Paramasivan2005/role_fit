import React, { useState } from "react";
import axios from "axios";
import ENV from "../../config/env";
import {
  BriefcaseBusiness,
  Sparkles,
  LoaderCircle,
  Target,
  Code2,
  GraduationCap,
  ListChecks,
  Lightbulb,
  MessageSquareText,
  Bookmark,
  CheckCircle2,
  AlertCircle,
  Clock,
  Building2,
  X,
} from "lucide-react";

const AnalyzeJob = () => {
  const [form, setForm] = useState({
    jobTitle: "",
    company: "",
    jobDescription: "",
  });

  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();

    if (form.jobDescription.trim().length < 50) {
      setError(
        "Please enter a complete job description (at least 50 characters).",
      );
      return;
    }

    setLoading(true);
    setError("");
    setAnalysis(null);
    setSaved(false);

    try {
      const response = await axios.post(
        `${ENV.API_URL}/api/analyze-job/analyze`,
        {
          jobTitle: form.jobTitle.trim(),
          companyName: form.company.trim(),
          jobDescription: form.jobDescription.trim(),
        },
        {
          withCredentials: true,
        },
      );

      const result =
        response.data?.data?.analysisResult ??
        response.data?.analysisResult ??
        response.data?.data?.analysis ??
        response.data?.analysis;

      if (!result || typeof result !== "object" || Array.isArray(result)) {
        throw new Error("The server returned an invalid analysis response.");
      }

      setAnalysis(result);
    } catch (err) {
      console.error("Analyze Job request failed:", err);

      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          err.message ||
          "Unable to analyze this job. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSave = () => {
    if (!analysis) return;

    // The backend saves the analysis automatically when
    // POST /api/analyze-job/analyze succeeds.
    setSaved(true);
  };

  const resetAnalysis = () => {
    setAnalysis(null);
    setError("");
    setSaved(false);
  };

  // Convert strings and objects into readable text.
  const asList = (value) => {
    if (typeof value === "string") {
      return value.trim() ? [value.trim()] : [];
    }

    if (!Array.isArray(value)) {
      return [];
    }

    return value
      .map((item) => {
        if (typeof item === "string") {
          return item;
        }

        if (item && typeof item === "object") {
          return (
            item.name ||
            item.description ||
            item.requirement ||
            item.question ||
            item.projectIdea ||
            item.title ||
            item.task ||
            ""
          );
        }

        return "";
      })
      .filter(Boolean);
  };

  const requiredSkills = Array.isArray(analysis?.requiredSkills)
    ? analysis.requiredSkills
    : [];

  const skills = asList(requiredSkills);

  const preferredSkills = asList(
    requiredSkills.filter(
      (skill) =>
        skill &&
        typeof skill === "object" &&
        skill.importance === "good_to_have",
    ),
  );

  const responsibilities = asList(analysis?.jobExpectations?.responsibilities);

  // Show the job's skill names as keywords when the backend
  // does not return a separate keywords property.
  const keywords = asList(
    analysis?.keywords?.length ? analysis.keywords : requiredSkills,
  );

  const interviewPreparation = analysis?.interviewPreparation ?? {};

  const interviewQuestions = [
    ...asList(interviewPreparation.technicalQuestions),
    ...asList(interviewPreparation.codingQuestions),
    ...asList(interviewPreparation.scenarioQuestions),
    ...asList(interviewPreparation.hrQuestions),
    ...asList(interviewPreparation.companySpecificQuestions),
  ];

  const roadmap = asList(analysis?.roadmap?.phases);

  const Section = ({ icon: Icon, title, children }) => (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-xl bg-violet-50 p-2.5 text-violet-600">
          <Icon size={20} />
        </div>
        <h3 className="font-semibold text-gray-900">{title}</h3>
      </div>
      {children}
    </section>
  );

  const EmptyMessage = ({ children }) => (
    <p className="text-sm leading-6 text-gray-500">{children}</p>
  );

  return (
    <main className="md:ml-18 lg:ml-64 min-h-screen bg-gray-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">
        {/* Header */}
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-violet-600">
              <Sparkles size={16} />
              RoleFit AI Tools
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Analyze Job
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
              Understand job requirements, discover important skills, and
              prepare confidently for your next interview.
            </p>
          </div>

          {analysis && (
            <button
              type="button"
              onClick={resetAnalysis}
              className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 sm:self-center"
            >
              <X size={16} />
              New Analysis
            </button>
          )}
        </header>

        {/* Input form */}
        {!analysis && (
          <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-100 bg-linear-to-r from-violet-50 to-indigo-50 px-5 py-5 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white p-3 text-violet-600 shadow-sm">
                  <BriefcaseBusiness size={23} />
                </div>

                <div>
                  <h2 className="font-semibold text-gray-900">
                    Job Description
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Paste the job details to get an AI-powered breakdown.
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleAnalyze} className="space-y-5 p-5 sm:p-7">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="jobTitle"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Job Title <span className="text-gray-400">(Optional)</span>
                  </label>

                  <div className="relative">
                    <BriefcaseBusiness
                      size={18}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="jobTitle"
                      name="jobTitle"
                      value={form.jobTitle}
                      onChange={handleChange}
                      placeholder="e.g. Full Stack Developer"
                      className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Company Name{" "}
                    <span className="text-gray-400">(Optional)</span>
                  </label>

                  <div className="relative">
                    <Building2
                      size={18}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="company"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="e.g. Google"
                      className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                    />
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label
                    htmlFor="jobDescription"
                    className="text-sm font-medium text-gray-700"
                  >
                    Paste Job Description
                  </label>

                  <span className="text-xs text-gray-400">
                    {form.jobDescription.length}/10000
                  </span>
                </div>

                <textarea
                  id="jobDescription"
                  name="jobDescription"
                  value={form.jobDescription}
                  onChange={(e) => {
                    if (e.target.value.length <= 10000) {
                      handleChange(e);
                    }
                  }}
                  maxLength={10000}
                  rows={9}
                  required
                  placeholder="Paste the complete job description here, including responsibilities, required skills, qualifications, and experience..."
                  className="w-full resize-y rounded-xl border border-gray-200 bg-white p-4 text-sm leading-7 outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                />

                <p className="mt-2 text-xs text-gray-400">
                  Include the full description for more useful results.
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  <AlertCircle size={19} className="mt-0.5 shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              <div className="flex flex-col justify-between gap-4 border-t border-gray-100 pt-5 sm:flex-row sm:items-center">
                <p className="text-xs leading-5 text-gray-500">
                  <CheckCircle2
                    size={15}
                    className="mr-1 inline text-emerald-600"
                  />
                  No resume upload required.
                </p>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <LoaderCircle size={19} className="animate-spin" />
                      Analyzing Job...
                    </>
                  ) : (
                    <>
                      <Sparkles size={19} />
                      Analyze Job
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Loading state */}
        {loading && (
          <div
            role="status"
            className="rounded-2xl border border-violet-100 bg-white px-5 py-12 text-center"
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
              <LoaderCircle size={29} className="animate-spin" />
            </div>
            <h3 className="font-semibold text-gray-900">
              Understanding the job requirements
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Identifying skills, responsibilities, and interview topics...
            </p>
          </div>
        )}

        {/* Analysis results */}
        {analysis && !loading && (
          <div className="space-y-6">
            <section className="rounded-2xl bg-linear-to-r from-violet-600 to-indigo-600 p-6 text-white sm:p-8">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium">
                    <CheckCircle2 size={15} />
                    Analysis Complete
                  </div>

                  <h2 className="text-xl font-bold sm:text-2xl">
                    {form.jobTitle || analysis.jobTitle || "Job Analysis"}
                  </h2>

                  <p className="mt-2 text-sm text-violet-100">
                    {form.company ||
                      analysis.companyName ||
                      analysis.company ||
                      "Job requirements overview"}
                  </p>

                  <p className="mt-4 max-w-2xl text-sm leading-6 text-violet-100">
                    {analysis.summary ||
                      "Review the requirements and preparation suggestions below."}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-violet-700 transition hover:bg-violet-50"
                >
                  {saved ? <CheckCircle2 size={18} /> : <Bookmark size={18} />}
                  {saved ? "Saved" : "Save Analysis"}
                </button>
              </div>
            </section>

            {saved && (
              <p className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
                Your analysis has already been saved to your account by the
                backend.
              </p>
            )}

            {/* Overview cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-white p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Code2 size={21} />
                </div>
                <p className="text-sm text-gray-500">Required Skills</p>
                <p className="mt-1 text-2xl font-bold text-gray-900">
                  {skills.length}
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <ListChecks size={21} />
                </div>
                <p className="text-sm text-gray-500">Responsibilities</p>
                <p className="mt-1 text-2xl font-bold text-gray-900">
                  {responsibilities.length}
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                  <MessageSquareText size={21} />
                </div>
                <p className="text-sm text-gray-500">Interview Questions</p>
                <p className="mt-1 text-2xl font-bold text-gray-900">
                  {interviewQuestions.length}
                </p>
              </div>
            </div>

            {/* Details grid */}
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
              <Section icon={Code2} title="Required Technical Skills">
                {skills.length ? (
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, index) => (
                      <span
                        key={`${skill}-${index}`}
                        className="rounded-lg border border-violet-100 bg-violet-50 px-3 py-2 text-sm font-medium text-violet-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <EmptyMessage>
                    No required skills were returned. Check the backend response
                    format.
                  </EmptyMessage>
                )}
              </Section>

              <Section icon={GraduationCap} title="Preferred Skills">
                {preferredSkills.length ? (
                  <div className="flex flex-wrap gap-2">
                    {preferredSkills.map((skill, index) => (
                      <span
                        key={`${skill}-${index}`}
                        className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <EmptyMessage>
                    No preferred skills were identified.
                  </EmptyMessage>
                )}
              </Section>

              <Section icon={ListChecks} title="Key Responsibilities">
                {responsibilities.length ? (
                  <ul className="space-y-3">
                    {responsibilities.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm leading-6 text-gray-600"
                      >
                        <CheckCircle2
                          size={17}
                          className="mt-1 shrink-0 text-emerald-600"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <EmptyMessage>
                    No responsibilities were returned.
                  </EmptyMessage>
                )}
              </Section>

              <Section icon={Target} title="Important Keywords">
                {keywords.length ? (
                  <div className="flex flex-wrap gap-2">
                    {keywords.map((keyword, index) => (
                      <span
                        key={`${keyword}-${index}`}
                        className="rounded-lg bg-gray-100 px-3 py-2 text-sm text-gray-700"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                ) : (
                  <EmptyMessage>No keywords were returned.</EmptyMessage>
                )}
              </Section>

              <Section icon={MessageSquareText} title="Interview Preparation">
                {interviewQuestions.length ? (
                  <ol className="space-y-4">
                    {interviewQuestions.map((question, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-xs font-semibold text-violet-700">
                          {index + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium leading-6 text-gray-800">
                            {question}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <EmptyMessage>
                    No interview questions were returned.
                  </EmptyMessage>
                )}
              </Section>

              <Section icon={Lightbulb} title="Learning Roadmap">
                {roadmap.length ? (
                  <ol className="space-y-4">
                    {roadmap.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                          {index + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium leading-6 text-gray-800">
                            {item}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <EmptyMessage>No learning roadmap was returned.</EmptyMessage>
                )}
              </Section>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 text-sm leading-6 text-gray-500">
              <Clock size={18} className="mt-0.5 shrink-0" />
              AI-generated results may not cover every employer requirement.
              Verify important details against the original job posting.
            </div>
          </div>
        )}

        {/* Initial helper cards */}
        {!analysis && !loading && (
          <section>
            <h2 className="mb-4 text-lg font-semibold text-gray-900">
              What you will discover
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  icon: Code2,
                  title: "Required Skills",
                  description:
                    "Identify the technical and soft skills employers expect.",
                },
                {
                  icon: Target,
                  title: "Job Expectations",
                  description:
                    "Understand responsibilities and important keywords.",
                },
                {
                  icon: MessageSquareText,
                  title: "Interview Prep",
                  description:
                    "Get relevant practice questions for your target role.",
                },
                {
                  icon: GraduationCap,
                  title: "Learning Roadmap",
                  description: "Find topics to focus on before applying.",
                },
              ].map(({ icon: Icon, title, description }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                    <Icon size={21} />
                  </div>
                  <h3 className="font-semibold text-gray-900">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

export default AnalyzeJob;
