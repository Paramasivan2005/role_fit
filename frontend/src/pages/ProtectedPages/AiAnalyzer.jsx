import React, { useRef, useState, useEffect } from "react";
import mammoth from "mammoth";
import DOMPurify from "dompurify";
import axios from "axios";
import ENV from "../../config/env";
import {
  Sparkles,
  UploadCloud,
  ShieldCheck,
  FileText,
  X,
  CheckCircle2,
  Target,
  Lightbulb,
  LoaderCircle,
} from "lucide-react";

const AIAnalyzer = () => {
  const fileInputRef = useRef(null);
  const analysisResultRef = useRef(null);

  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [resumePreviewUrl, setResumePreviewUrl] = useState(null);
  const [activeImprovementIndex, setActiveImprovementIndex] = useState(null);
  const [editedSuggestion, setEditedSuggestion] = useState("");
  const [appliedSuggestions, setAppliedSuggestions] = useState([]);
  const [updatedResume, setUpdatedResume] = useState(null);
  const [updatedAnalysis, setUpdatedAnalysis] = useState(null);
  const [isApplying, setIsApplying] = useState(false);
  const [generatingFormat, setGeneratingFormat] = useState(null);
  const [hasAppliedChanges, setHasAppliedChanges] = useState(false);
  const [docxHtml, setDocxHtml] = useState("");
  const [docxLoading, setDocxLoading] = useState(false);
  const [docxError, setDocxError] = useState("");

  const openImprovementEditor = (item, index) => {
    setActiveImprovementIndex(index);

    setEditedSuggestion(
      appliedSuggestions[index] ||
        item.replacementText ||
        item.suggestion ||
        "",
    );
  };

  useEffect(() => {
    if (analysis && !isAnalyzing && analysisResultRef.current) {
      analysisResultRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [analysis, isAnalyzing]);

  useEffect(() => {
    if (!resume || !resume.name.toLowerCase().endsWith(".docx")) {
      setDocxHtml("");
      setDocxError("");
      setDocxLoading(false);
      return;
    }

    let cancelled = false;

    const convertDocx = async () => {
      setDocxLoading(true);
      setDocxHtml("");
      setDocxError("");

      try {
        const arrayBuffer = await resume.arrayBuffer();

        const result = await mammoth.convertToHtml({
          arrayBuffer,
        });

        if (!cancelled) {
          setDocxHtml(result.value);
        }
      } catch (error) {
        console.error("DOCX preview error:", error);

        if (!cancelled) {
          setDocxError("Unable to preview this DOCX file.");
        }
      } finally {
        if (!cancelled) {
          setDocxLoading(false);
        }
      }
    };

    convertDocx();

    return () => {
      cancelled = true;
    };
  }, [resume]);

  const handleApplyImprovements = async (selectedImprovements) => {
    if (!resume || !jobDescription.trim()) {
      setError("Upload a resume and enter the job description first.");
      return false;
    }

    if (!selectedImprovements?.length) {
      setError("Select at least one improvement to apply.");
      return false;
    }

    // Capture the selected index before the asynchronous request.
    const selectedIndex = activeImprovementIndex;

    if (selectedIndex === null || selectedIndex < 0) {
      setError("Please select an improvement first.");
      return false;
    }

    setIsApplying(true);
    setError("");

    try {
      setHasAppliedChanges(false);
      setUpdatedResume(null);
      const formData = new FormData();

      formData.append("resume", resume);
      formData.append("jobDescription", jobDescription.trim());
      formData.append("improvements", JSON.stringify(selectedImprovements));

      const API_URL = ENV.API_URL || "http://localhost:5000";

      const response = await axios.post(
        `${API_URL}/api/ai-analyzer/apply-improvements`,
        formData,
        {
          withCredentials: true,
        },
      );

      if (
        !response.data?.success ||
        !response.data?.data?.fileBase64 ||
        !response.data?.data?.fileName
      ) {
        throw new Error(
          response.data?.message ||
            "The server did not return the updated resume.",
        );
      }

      const result = response.data.data;

      // Store the updated resume for downloading.
      setUpdatedResume({
        fileName: result.fileName,
        fileBase64: result.fileBase64,
      });

      setHasAppliedChanges(true);

      // Convert Base64 to a DOCX File for subsequent edits.
      const binary = atob(result.fileBase64);
      const bytes = new Uint8Array(binary.length);

      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }

      const updatedBlob = new Blob([bytes], {
        type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      });

      const updatedFile = new File([updatedBlob], result.fileName, {
        type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      });

      // Use the updated document for the next improvement.
      setResume(updatedFile);

      // Do not replace the original analysis.
      // The backend currently returns the file, not a new analysis.
      setUpdatedAnalysis(null);

      // Mark only the selected suggestion as reviewed.
      setAppliedSuggestions((previous) => {
        const updated = [...previous];
        updated[selectedIndex] = selectedImprovements[0].replacementText;
        return updated;
      });
      // Close the editor after successful application.
      setActiveImprovementIndex(null);
      setEditedSuggestion("");
      return true;
    } catch (err) {
      setUpdatedResume(null);
      setHasAppliedChanges(false);
      console.error("Apply error message:", err.message);
      console.error("HTTP status:", err.response?.status);
      console.error("Backend error response:", err.response?.data);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to apply improvements. Please try again.",
      );

      return false;
    } finally {
      setIsApplying(false);
    }
  };

  const applyImprovement = async () => {
    setError("");

    if (activeImprovementIndex === null) {
      setError("Please select an improvement first.");
      return;
    }

    const replacementText = editedSuggestion.trim();

    if (!replacementText) {
      setError("Please enter your improved resume text.");
      return;
    }

    if (!resume) {
      setError("Please upload your resume first.");
      return;
    }

    const improvement = analysis?.improvements?.[activeImprovementIndex];

    if (!improvement?.originalText?.trim()) {
      setError(
        "The AI response is missing originalText. Please analyze your resume again.",
      );
      return;
    }

    const selectedIndex = activeImprovementIndex;

    const selectedImprovement = {
      originalText: improvement.originalText,
      replacementText,
    };

    // PDF: save the approved suggestion for full resume generation.
    if (resume.name.toLowerCase().endsWith(".pdf")) {
      setAppliedSuggestions((previous) => {
        const updated = [...previous];
        updated[selectedIndex] = replacementText;
        return updated;
      });

      setActiveImprovementIndex(null);
      setEditedSuggestion("");

      setError("");

      return;
    }

    // DOCX: keep the existing backend workflow.
    if (resume.name.toLowerCase().endsWith(".docx")) {
      try {
        const result = await handleApplyImprovements([selectedImprovement]);

        if (!result) {
          setError("Failed to apply the improvement. Please try again.");
        }
      } catch (error) {
        console.error("Failed to apply resume improvement:", error);

        setError(
          error?.response?.data?.message ||
            error?.message ||
            "Unable to apply the improvement. Please try again.",
        );
      }

      return;
    }

    setError("Please upload a PDF or DOCX resume.");
  };

  const MAX_FILE_SIZE = 5 * 1024 * 1024;

  const MAX_JD_LENGTH = 5000;

  const handleFileChange = (event) => {
    // Do not allow another file while one is already selected.
    if (resume) {
      event.target.value = "";
      return;
    }

    const file = event.target.files?.[0];

    if (!file) return;

    setError("");

    const allowedExtensions = /\.(pdf|docx)$/i;

    if (!allowedExtensions.test(file.name)) {
      setError("Please upload a PDF or DOCX file.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("File size must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    setAnalysis(null);
    setUpdatedResume(null);
    setUpdatedAnalysis(null);
    setAppliedSuggestions([]);
    setActiveImprovementIndex(null);
    setEditedSuggestion("");

    setResume(file);

    if (resumePreviewUrl) {
      URL.revokeObjectURL(resumePreviewUrl);
    }

    const previewUrl = URL.createObjectURL(file);
    setResumePreviewUrl(previewUrl);
  };

  const removeResume = () => {
    if (resumePreviewUrl) {
      URL.revokeObjectURL(resumePreviewUrl);
    }

    setResume(null);
    setResumePreviewUrl(null);
    setAnalysis(null);
    setUpdatedResume(null);
    setUpdatedAnalysis(null);
    setAppliedSuggestions([]);
    setActiveImprovementIndex(null);
    setEditedSuggestion("");
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleAnalyze = async () => {
    setError("");
    setAnalysis(null);
    if (!resume) {
      setError("Please upload your resume first.");
      return;
    }

    if (!jobDescription.trim()) {
      setError("Please paste the job description.");
      return;
    }

    if (jobDescription.trim().length > MAX_JD_LENGTH) {
      setError("Job description cannot exceed 5000 characters.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resume);
    formData.append("jobDescription", jobDescription.trim());
    setIsAnalyzing(true);

    try {
      const API_URL = ENV.API_URL || "http://localhost:5000";
      const response = await axios.post(
        `${API_URL}/api/ai-analyzer/analyze-resume`,
        formData,
        {
          withCredentials: true,
        },
      );

      if (!response.data?.success) {
        throw new Error(
          response.data?.message || "Failed to analyze your resume.",
        );
      }
      console.log("Full AI analysis:", response.data.data);
      console.log("Improvements:", response.data.data.improvements);
      setAnalysis(response.data.data);
    } catch (error) {
      console.error("Resume analysis failed:", error);
      setError(
        error.response?.data?.message ||
          error.message ||
          "Unable to analyze your resume. Please try again.",
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleGenerateImprovedResume = async (format) => {
    if (!resume || !analysis || !jobDescription.trim()) {
      setError("Analyze your resume before generating an improved version.");
      return;
    }

    setError("");
    setGeneratingFormat(format);

    try {
      const formData = new FormData();

      formData.append("resume", resume);
      formData.append("jobDescription", jobDescription.trim());
      formData.append("format", format);

      // Send only improvements that the user has applied.
      const approvedImprovements = appliedSuggestions
        .map((replacementText, index) => {
          if (!replacementText?.trim()) return null;

          const originalText = analysis.improvements?.[index]?.originalText;

          if (!originalText?.trim()) return null;

          return {
            originalText,
            replacementText,
          };
        })
        .filter(Boolean);

      formData.append("improvements", JSON.stringify(approvedImprovements));

      const API_URL = ENV.API_URL || "http://localhost:5000";

      const response = await axios.post(
        `${API_URL}/api/ai-analyzer/generate-improved-resume`,
        formData,
        { withCredentials: true },
      );

      const result = response.data?.data;

      if (!response.data?.success || !result?.fileBase64 || !result?.fileName) {
        throw new Error(
          response.data?.message ||
            "The server did not return the generated resume.",
        );
      }

      const binary = atob(result.fileBase64);
      const bytes = new Uint8Array(binary.length);

      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }

      const mimeType =
        format === "pdf"
          ? "application/pdf"
          : "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

      const blob = new Blob([bytes], { type: mimeType });
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = downloadUrl;
      link.download = result.fileName;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.setTimeout(() => {
        URL.revokeObjectURL(downloadUrl);
      }, 1000);
    } catch (err) {
      console.error("Resume generation failed:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to generate your improved resume.",
      );
    } finally {
      setGeneratingFormat(null);
    }
  };

  return (
    <div className="md:ml-18 lg:ml-64 min-h-screen bg-slate-50/70 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page heading */}

        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
            <Sparkles size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              AI Resume Analyzer
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
              Upload your resume and paste the job description to get your ATS
              score, keyword match, missing skills, and personalized improvement
              suggestions.
            </p>
          </div>
        </div>

        {/* Analyzer form */}

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8">
          {/* Step 1 */}

          <div className="mb-3 flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600">
              1
            </span>

            <div>
              <h2 className="font-semibold text-slate-900">Upload Resume</h2>

              <p className="mt-1 text-sm text-slate-500">
                Upload your resume in PDF or DOCX format (Max 5 MB).
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {/* LEFT SIDE — Upload and selected file */}

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();

                  const file = event.dataTransfer.files?.[0];

                  if (file && fileInputRef.current) {
                    const transfer = new DataTransfer();

                    transfer.items.add(file);

                    fileInputRef.current.files = transfer.files;

                    fileInputRef.current.dispatchEvent(
                      new Event("change", { bubbles: true }),
                    );
                  }
                }}
                className="flex min-h-48 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-indigo-200 bg-indigo-50/20 px-4 py-7 text-center transition hover:border-indigo-400 hover:bg-indigo-50/60"
              >
                <UploadCloud size={40} className="mb-3 text-indigo-500" />

                <span className="font-medium text-slate-700">
                  Drag & drop your resume here
                </span>

                <span className="my-2 text-sm text-slate-400">or</span>

                <span className="rounded-lg border border-indigo-300 bg-white px-5 py-2 text-sm font-semibold text-indigo-600">
                  Choose File
                </span>

                <span className="mt-3 text-xs text-slate-500">
                  PDF, DOCX · Max 5 MB
                </span>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx"
                onChange={handleFileChange}
                className="hidden"
              />

              {resume && (
                <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
                  <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600">
                    <FileText size={24} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="break-all text-sm font-semibold text-slate-800">
                      {resume.name}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {(resume.size / (1024 * 1024)).toFixed(2)} MB
                    </p>

                    <p className="mt-2 flex items-center gap-1 text-xs text-emerald-600">
                      <CheckCircle2 size={14} />
                      File selected
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={removeResume}
                    aria-label="Remove resume"
                    className="rounded-md p-1 text-slate-400 hover:bg-red-50 hover:text-red-500"
                  >
                    <X size={18} />
                  </button>
                </div>
              )}
            </div>

            {/* RIGHT SIDE — Resume preview */}

            <div className="min-w-0">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-semibold text-slate-900">Resume Preview</h3>

                {resume && (
                  <span className="text-xs text-slate-500">{resume.name}</span>
                )}
              </div>

              <div className="flex min-h-75 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 xl:min-h-115">
                {!resume ? (
                  <div className="px-5 py-10 text-center">
                    <FileText size={42} className="mx-auto text-slate-300" />

                    <p className="mt-3 text-sm font-medium text-slate-600">
                      Your resume preview will appear here
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Upload a PDF or DOCX file to get started.
                    </p>
                  </div>
                ) : resume.name.toLowerCase().endsWith(".pdf") &&
                  resumePreviewUrl ? (
                  <iframe
                    src={resumePreviewUrl}
                    title="Uploaded resume preview"
                    className="h-115 w-full bg-white"
                  />
                ) : resume.name.toLowerCase().endsWith(".docx") ? (
                  <div className="h-115 w-full overflow-auto bg-white p-4 sm:p-6">
                    {docxLoading ? (
                      <div className="flex h-full items-center justify-center">
                        <p className="text-sm text-slate-500">
                          Preparing resume preview...
                        </p>
                      </div>
                    ) : docxError ? (
                      <div className="flex h-full items-center justify-center">
                        <p className="text-sm text-red-500">{docxError}</p>
                      </div>
                    ) : docxHtml ? (
                      <article
                        className="
                                      mx-auto
                                  min-h-280.75
                                  w-full
                                  max-w-198.5
                                  bg-white
                                  px-15
                                  py-17.5
                                  text-[14px]
                                  leading-relaxed
                                  text-slate-800
                                  shadow-md
                                  wrap-break-word

                                  [&_h1]:mb-3
                                  [&_h1]:mt-5
                                  [&_h1]:text-2xl
                                  [&_h1]:font-bold

                                  [&_h2]:mb-2
                                  [&_h2]:mt-4
                                  [&_h2]:text-lg
                                  [&_h2]:font-semibold

                                  [&_h3]:mb-2
                                  [&_h3]:mt-3
                                  [&_h3]:font-semibold

                                  [&_p]:mb-3
                                  [&_ul]:mb-3
                                  [&_ul]:list-disc
                                  [&_ul]:pl-6
                                  [&_ol]:mb-3
                                  [&_ol]:list-decimal
                                  [&_ol]:pl-6
                                  [&_li]:mb-1

                                  [&_table]:mb-4
                                  [&_table]:w-full
                                  [&_table]:border-collapse
                                  [&_td]:border
                                  [&_td]:border-slate-300
                                  [&_td]:p-2
                                  [&_th]:border
                                  [&_th]:border-slate-300
                                  [&_th]:p-2
        "
                        dangerouslySetInnerHTML={{
                          __html: DOMPurify.sanitize(docxHtml),
                        }}
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <p className="text-sm text-slate-500">
                          No preview content available.
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="px-5 py-10 text-center">
                    <FileText size={42} className="mx-auto text-amber-400" />

                    <p className="mt-3 text-sm font-medium text-slate-700">
                      Preview unavailable
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Please upload a PDF or DOCX file.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Step 2 */}

          <div className="mb-3 mt-7 flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600">
              2
            </span>

            <div>
              <h2 className="font-semibold text-slate-900">
                Paste Job Description
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Copy and paste the job description from the job posting.
              </p>
            </div>
          </div>

          <textarea
            value={jobDescription}
            onChange={(event) =>
              setJobDescription(event.target.value.slice(0, MAX_JD_LENGTH))
            }
            maxLength={MAX_JD_LENGTH}
            rows={7}
            placeholder="Paste the job description here..."
            className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
          />

          <div className="mt-2 text-right text-xs text-slate-400">
            {jobDescription.length}/{MAX_JD_LENGTH}
          </div>

          {/* Validation message */}

          {error && (
            <p
              role="alert"
              className="mt-3 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-700"
            >
              {error}
            </p>
          )}

          {/* Analyze button */}

          <button
            type="button"
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isAnalyzing ? (
              <>
                <LoaderCircle size={19} className="animate-spin" />
                Analyzing Resume...
              </>
            ) : (
              <>
                <Sparkles size={19} />
                Analyze Resume
              </>
            )}
          </button>

          <p className="mt-3 text-center text-xs text-slate-400">
            Your resume will be evaluated against the job description you
            provide.
          </p>
        </section>

        {/* Analysis Results */}

        {analysis && (
          <section
            ref={analysisResultRef}
            className="scroll-mt-24 space-y-6 sm:space-y-8"
          >
            {/* Results heading */}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                  <Sparkles size={14} />
                  AI-powered analysis
                </div>

                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Your Resume Insights
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Understand your job match and discover ways to strengthen your
                  resume.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setAnalysis(null);

                  setError("");

                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:self-auto"
              >
                Analyze Another Resume
              </button>
            </div>

            {/* Score hero */}

            <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-950 via-indigo-950 to-indigo-800 p-6 text-white shadow-lg sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl" />

              <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr]">
                {/* Circular score */}

                <div className="flex justify-center">
                  <div className="relative h-44 w-44">
                    <svg
                      viewBox="0 0 160 160"
                      className="h-full w-full -rotate-90"
                    >
                      <circle
                        cx="80"
                        cy="80"
                        r="68"
                        fill="none"
                        stroke="rgba(255,255,255,0.15)"
                        strokeWidth="10"
                      />

                      <circle
                        cx="80"
                        cy="80"
                        r="68"
                        fill="none"
                        stroke={
                          analysis.atsScore >= 80
                            ? "#34d399"
                            : analysis.atsScore >= 60
                              ? "#fbbf24"
                              : "#fb7185"
                        }
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={`${(Math.max(0, Math.min(100, analysis.atsScore)) / 100) * 427.26} 427.26`}
                      />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-5xl font-bold tracking-tight">
                        {analysis.atsScore}
                      </span>

                      <span className="mt-1 text-sm text-indigo-200">
                        out of 100
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-indigo-200">
                    RESUME MATCH SCORE
                  </p>

                  <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
                    {analysis.atsScore >= 80
                      ? "Strong job alignment"
                      : analysis.atsScore >= 60
                        ? "Room to improve"
                        : "Needs more alignment"}
                  </h3>

                  <p className="mt-3 max-w-2xl text-sm leading-7 text-indigo-100">
                    {analysis.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-indigo-50">
                      Job-specific analysis
                    </span>

                    <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-indigo-50">
                      AI-generated feedback
                    </span>
                  </div>
                </div>
              </div>

              <p className="relative mt-6 border-t border-white/10 pt-4 text-xs leading-5 text-indigo-200">
                This is an estimated match score for the supplied job
                description, not an official score from an applicant tracking
                system.
              </p>
            </div>

            {/* Summary cards */}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-500">
                    Matched keywords
                  </span>

                  <span className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
                    <CheckCircle2 size={19} />
                  </span>
                </div>

                <p className="mt-4 text-3xl font-bold text-slate-900">
                  {analysis.matchedKeywords?.length || 0}
                </p>

                <p className="mt-1 text-xs text-emerald-700">
                  Relevant terms identified
                </p>
              </div>

              <div className="rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-500">
                    Missing keywords
                  </span>

                  <span className="rounded-xl bg-amber-50 p-2 text-amber-600">
                    <Target size={19} />
                  </span>
                </div>

                <p className="mt-4 text-3xl font-bold text-slate-900">
                  {analysis.missingKeywords?.length || 0}
                </p>

                <p className="mt-1 text-xs text-amber-700">
                  Potential areas to address
                </p>
              </div>

              <div className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-500">
                    Resume strengths
                  </span>

                  <span className="rounded-xl bg-indigo-50 p-2 text-indigo-600">
                    <ShieldCheck size={19} />
                  </span>
                </div>

                <p className="mt-4 text-3xl font-bold text-slate-900">
                  {analysis.strengths?.length || 0}
                </p>

                <p className="mt-1 text-xs text-indigo-700">
                  Positive points identified
                </p>
              </div>

              <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-500">
                    Improvements
                  </span>

                  <span className="rounded-xl bg-purple-50 p-2 text-purple-600">
                    <Lightbulb size={19} />
                  </span>
                </div>

                <p className="mt-4 text-3xl font-bold text-slate-900">
                  {analysis.improvements?.length || 0}
                </p>

                <p className="mt-1 text-xs text-purple-700">
                  Suggestions from the AI
                </p>
              </div>
            </div>

            {/* Keyword analysis */}

            <div className="grid gap-5 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
                    <CheckCircle2 size={21} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      Matched Keywords
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      Skills and terms found in your resume
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {analysis.matchedKeywords?.length ? (
                    analysis.matchedKeywords.map((keyword, index) => (
                      <span
                        key={`${keyword}-${index}`}
                        className="rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-800"
                      >
                        {keyword}
                      </span>
                    ))
                  ) : (
                    <p className="text-sm text-slate-500">
                      No matched keywords were returned.
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-amber-50 p-2.5 text-amber-600">
                    <Target size={21} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      Missing Keywords
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      Relevant terms to review for your target role
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {analysis.missingKeywords?.length ? (
                    analysis.missingKeywords.map((keyword, index) => (
                      <span
                        key={`${keyword}-${index}`}
                        className="rounded-lg border border-amber-100 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800"
                      >
                        {keyword}
                      </span>
                    ))
                  ) : (
                    <p className="text-sm text-slate-500">
                      No missing keywords were identified.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Strengths */}

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5">
                <h3 className="text-lg font-bold text-slate-900">
                  Your Strengths
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  What is already working well in your resume
                </p>
              </div>

              {analysis.strengths?.length ? (
                <div className="grid gap-3 md:grid-cols-2">
                  {analysis.strengths.map((strength, index) => (
                    <div
                      key={`${strength}-${index}`}
                      className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                    >
                      <CheckCircle2
                        size={19}
                        className="mt-0.5 shrink-0 text-emerald-600"
                      />

                      <p className="text-sm leading-6 text-slate-700">
                        {strength}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  No strengths were returned.
                </p>
              )}
            </div>

            {/* Improvement suggestions */}

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Improvement Studio
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Review suggestions and customize the improvements you want
                    to make.
                  </p>
                </div>

                <span className="self-start rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
                  {appliedSuggestions.filter(Boolean).length} reviewed
                </span>
              </div>

              {analysis.improvements?.length ? (
                <div className="space-y-4">
                  {analysis.improvements.map((item, index) => {
                    const isEditing = activeImprovementIndex === index;

                    const isApplied = Boolean(appliedSuggestions[index]);

                    return (
                      <article
                        key={index}
                        className="overflow-hidden rounded-2xl border border-slate-200 transition hover:border-indigo-200"
                      >
                        <div className="p-4 sm:p-5">
                          <div className="flex items-start gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-700">
                              {String(index + 1).padStart(2, "0")}
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h4 className="font-semibold text-slate-900">
                                  {item.issue}
                                </h4>

                                {isApplied && (
                                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                                    Reviewed
                                  </span>
                                )}
                              </div>

                              <p className="mt-2 text-sm leading-6 text-slate-600">
                                {item.suggestion}
                              </p>

                              <button
                                type="button"
                                onClick={(event) => {
                                  event.preventDefault();
                                  event.stopPropagation();
                                  setError("");

                                  if (isEditing) {
                                    setActiveImprovementIndex(null);
                                    setEditedSuggestion("");
                                    return;
                                  }

                                  setActiveImprovementIndex(index);
                                  setEditedSuggestion(
                                    appliedSuggestions[index] ||
                                      item.replacementText ||
                                      item.suggestion ||
                                      "",
                                  );
                                }}
                                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-100"
                              >
                                <Lightbulb size={16} />

                                {isEditing
                                  ? "Close Editor"
                                  : isApplied
                                    ? "Edit Changes"
                                    : "Apply Changes"}
                              </button>
                            </div>
                          </div>

                          {isEditing && (
                            <div className="mt-5 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4">
                              <label className="mb-2 block text-sm font-semibold text-slate-800">
                                Customize your improvement
                              </label>

                              <textarea
                                value={editedSuggestion}
                                onChange={(event) =>
                                  setEditedSuggestion(event.target.value)
                                }
                                rows={4}
                                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm leading-6 text-slate-700 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                                placeholder="Edit your suggested improvement..."
                              />

                              <div className="mt-3 flex flex-wrap gap-2">
                                <button
                                  type="button"
                                  onClick={applyImprovement}
                                  disabled={
                                    !editedSuggestion.trim() || isApplying
                                  }
                                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                  {isApplying ? (
                                    <>
                                      <LoaderCircle
                                        size={16}
                                        className="animate-spin"
                                      />
                                      Applying to Resume...
                                    </>
                                  ) : (
                                    <>
                                      <CheckCircle2 size={16} />
                                      Apply to Resume
                                    </>
                                  )}
                                </button>

                                <button
                                  type="button"
                                  onClick={() => {
                                    setActiveImprovementIndex(null);

                                    setEditedSuggestion("");
                                  }}
                                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          )}

                          {!isEditing && isApplied && (
                            <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50/60 p-4">
                              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-emerald-700">
                                Your saved improvement
                              </p>

                              <p className="text-sm leading-6 text-slate-700">
                                {appliedSuggestions[index]}
                              </p>
                            </div>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  No improvement suggestions were returned.
                </p>
              )}

              <p className="mt-5 rounded-xl bg-slate-50 p-4 text-xs leading-5 text-slate-500">
                Your edits are saved in this page's current state as an
                improvement plan. They do not directly modify the uploaded PDF
                or DOCX file.
              </p>
            </div>
          </section>
        )}

        {analysis && (
          <section className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
                <Sparkles size={23} />
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Generate Improved Resume
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Generate a complete, ATS-friendly resume using your uploaded
                  resume, job description, and applied improvements. Choose your
                  preferred download format.
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => handleGenerateImprovedResume("pdf")}
                disabled={Boolean(generatingFormat)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {generatingFormat === "pdf" ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    Generating PDF...
                  </>
                ) : (
                  <>
                    <FileText size={18} />
                    Generate & Download PDF
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleGenerateImprovedResume("docx")}
                disabled={Boolean(generatingFormat)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-white px-5 py-3 font-semibold text-indigo-700 transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {generatingFormat === "docx" ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    Generating DOCX...
                  </>
                ) : (
                  <>
                    <FileText size={18} />
                    Generate & Download DOCX
                  </>
                )}
              </button>
            </div>

            <p className="mt-3 text-xs leading-5 text-slate-500">
              The generated resume uses a new, clean single-column layout.
              Review the content before submitting it to an employer.
            </p>
          </section>
        )}

        {hasAppliedChanges && updatedResume && (
          <div className="flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-semibold text-emerald-900">
                Resume updated successfully
              </h3>

              <p className="mt-1 text-sm text-emerald-700">
                Your updated ATS score is{" "}
                {updatedAnalysis?.atsScore ?? analysis?.atsScore}/100.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                const binary = atob(updatedResume.fileBase64);

                const bytes = new Uint8Array(binary.length);

                for (let i = 0; i < binary.length; i++) {
                  bytes[i] = binary.charCodeAt(i);
                }

                const blob = new Blob([bytes], {
                  type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                });

                const url = URL.createObjectURL(blob);

                const link = document.createElement("a");

                link.href = url;

                link.download = updatedResume.fileName;

                document.body.appendChild(link);

                link.click();

                link.remove();

                setTimeout(() => URL.revokeObjectURL(url), 1000);
              }}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
            >
              <FileText size={18} />
              Download Updated Resume
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAnalyzer;
