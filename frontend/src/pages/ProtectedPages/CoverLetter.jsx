import { useState } from "react";
import axios from "axios";
import { FileText, Loader2, Copy, RotateCcw } from "lucide-react";
import ENV from "../../config/env";

const initialForm = {
  fullName: "",
  jobTitle: "",
  companyName: "",
  jobDescription: "",
  skills: "",
  experience: "",
};

export default function CoverLetter() {
  const [form, setForm] = useState(initialForm);
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Generate cover letter using backend API
  const handleGenerate = async (event) => {
    event.preventDefault();

    setError("");
    setCoverLetter("");
    setCopied(false);
    setLoading(true);

    try {
      const response = await axios.post(
        `${ENV.API_URL}/api/cover-letter/generate`,
        {
          fullName: form.fullName.trim(),
          jobTitle: form.jobTitle.trim(),
          companyName: form.companyName.trim(),
          jobDescription: form.jobDescription.trim(),
          skills: form.skills.trim(),
          experience: form.experience.trim(),
        },
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      const result =
        response.data?.data?.coverLetter ??
        response.data?.coverLetter ??
        response.data?.data?.content ??
        response.data?.content;

      if (
        !response.data?.success ||
        typeof result !== "string" ||
        !result.trim()
      ) {
        throw new Error(
          response.data?.message ||
            "The server returned an empty cover letter. Please try again.",
        );
      }

      setCoverLetter(result.trim());
    } catch (err) {
      console.error("Cover letter generation error:", err);

      if (err.response?.status === 401) {
        setError("Your session has expired. Please log in again.");
      } else if (err.response?.status === 400) {
        setError(
          err.response?.data?.message ||
            "Please check your information and try again.",
        );
      } else if (err.response?.status === 429) {
        setError("Too many requests. Please wait a moment and try again.");
      } else if (err.response?.status >= 500) {
        setError(
          err.response?.data?.message ||
            "Server error while generating your cover letter. Please try again.",
        );
      } else {
        setError(
          err.response?.data?.message ||
            err.message ||
            "Failed to generate the cover letter. Please try again.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // Copy generated cover letter
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(coverLetter);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setError("Unable to copy the cover letter. Please copy it manually.");
    }
  };

  // Reset form and generated content
  const handleReset = () => {
    setForm(initialForm);
    setCoverLetter("");
    setError("");
    setCopied(false);
  };

  return (
    <main className="md:ml-18 lg:ml-64 min-h-screen bg-gray-50 px-4 py-8 text-gray-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8">
          <div className="mb-3 flex items-center gap-3">
            <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
              <FileText size={25} />
            </div>

            <div>
              <h1 className="text-2xl font-bold sm:text-3xl">
                AI Cover Letter Generator
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Create a personalized cover letter for your next opportunity.
              </p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Input Form */}
          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
            <h2 className="mb-6 text-lg font-semibold">Your Information</h2>

            <form onSubmit={handleGenerate} className="space-y-5">
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-sm font-medium"
                >
                  Full Name
                </label>

                <input
                  id="fullName"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  maxLength={100}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="jobTitle"
                    className="mb-2 block text-sm font-medium"
                  >
                    Job Title
                  </label>

                  <input
                    id="jobTitle"
                    name="jobTitle"
                    value={form.jobTitle}
                    onChange={handleChange}
                    placeholder="Full Stack Developer"
                    required
                    maxLength={150}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="companyName"
                    className="mb-2 block text-sm font-medium"
                  >
                    Company Name
                  </label>

                  <input
                    id="companyName"
                    name="companyName"
                    value={form.companyName}
                    onChange={handleChange}
                    placeholder="Company name"
                    required
                    maxLength={150}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="skills"
                  className="mb-2 block text-sm font-medium"
                >
                  Key Skills
                </label>

                <textarea
                  id="skills"
                  name="skills"
                  value={form.skills}
                  onChange={handleChange}
                  placeholder="React, Node.js, PostgreSQL, Prisma..."
                  rows={3}
                  maxLength={2000}
                  className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label
                  htmlFor="experience"
                  className="mb-2 block text-sm font-medium"
                >
                  Experience or Projects
                </label>

                <textarea
                  id="experience"
                  name="experience"
                  value={form.experience}
                  onChange={handleChange}
                  placeholder="Describe your experience, internships, or projects."
                  rows={3}
                  maxLength={3000}
                  className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label
                  htmlFor="jobDescription"
                  className="mb-2 block text-sm font-medium"
                >
                  Job Description
                </label>

                <textarea
                  id="jobDescription"
                  name="jobDescription"
                  value={form.jobDescription}
                  onChange={handleChange}
                  placeholder="Paste the job description here..."
                  rows={6}
                  maxLength={10000}
                  required
                  className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />

                <p className="mt-1 text-right text-xs text-gray-400">
                  {form.jobDescription.length}/10000 characters
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <FileText size={18} />
                      Generate Cover Letter
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-5 py-3 font-medium text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
                >
                  <RotateCcw size={17} />
                  Reset
                </button>
              </div>
            </form>
          </section>

          {/* Generated Cover Letter */}
          <section className="flex min-h-125 flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">Your Cover Letter</h2>

                <p className="mt-1 text-sm text-gray-500">
                  Your generated letter will appear here.
                </p>
              </div>

              {coverLetter && (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium transition hover:bg-gray-100"
                >
                  <Copy size={16} />
                  {copied ? "Copied!" : "Copy"}
                </button>
              )}
            </div>

            {coverLetter ? (
              <textarea
                aria-label="Generated cover letter"
                value={coverLetter}
                onChange={(event) => {
                  setCoverLetter(event.target.value);
                  setCopied(false);
                }}
                className="min-h-112.5 w-full flex-1 resize-y rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm leading-7 outline-none focus:border-indigo-400"
              />
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 px-6 py-12 text-center">
                <div className="mb-4 rounded-full bg-gray-100 p-4 text-gray-500">
                  <FileText size={30} />
                </div>

                <h3 className="font-semibold text-gray-700">
                  No cover letter yet
                </h3>

                <p className="mt-2 max-w-xs text-sm leading-6 text-gray-500">
                  Fill in your details and job description, then generate your
                  personalized cover letter.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
