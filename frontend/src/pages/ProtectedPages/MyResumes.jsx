import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";
import {
  Plus,
  FileText,
  Download,
  Star,
  ArrowRight,
  Sparkles,
  Loader2,
  ExternalLink,
} from "lucide-react";
import ENV from "../../config/env";

const MyResumes = () => {
  const [resumes, setResumes] = useState([]);
  const [starredTemplates, setStarredTemplates] = useState([]);

  const [resumesLoading, setResumesLoading] = useState(true);
  const [favoritesLoading, setFavoritesLoading] = useState(true);

  const [processingFavoriteIds, setProcessingFavoriteIds] = useState(
    new Set()
  );

  const [resumeError, setResumeError] = useState("");
  const [favoriteError, setFavoriteError] = useState("");

  // Fetch all user resumes
  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const response = await axios.get(
          `${ENV.API_URL}/api/resumes`,
          { withCredentials: true }
        );

        setResumes(response.data.data || []);
      } catch (error) {
        console.error("Fetch resumes error:", error);

        setResumeError(
          error.response?.status === 401
            ? "Please log in to view your resumes."
            : "Unable to load your resumes."
        );
      } finally {
        setResumesLoading(false);
      }
    };

    fetchResumes();
  }, []);

  // Fetch starred templates
  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const response = await axios.get(
          `${ENV.API_URL}/api/templates/favorites`,
          { withCredentials: true }
        );

        setStarredTemplates(response.data.templates || []);
      } catch (error) {
        console.error("Fetch favorites error:", error);

        setFavoriteError(
          error.response?.status === 401
            ? "Please log in to view your favorite templates."
            : "Unable to load favorite templates."
        );
      } finally {
        setFavoritesLoading(false);
      }
    };

    fetchFavorites();
  }, []);

  // Remove favorite template with optimistic UI
  const removeFavorite = async (templateId) => {
    const previousTemplates = starredTemplates;

    setStarredTemplates((prev) =>
      prev.filter((template) => template.id !== templateId)
    );

    setProcessingFavoriteIds((prev) => {
      const updated = new Set(prev);
      updated.add(templateId);
      return updated;
    });

    try {
      await axios.delete(
        `${ENV.API_URL}/api/templates/${templateId}/favorite`,
        { withCredentials: true }
      );
    } catch (error) {
      console.error("Remove favorite error:", error);

      // Restore the template if API fails
      setStarredTemplates(previousTemplates);

      if (error.response?.status === 401) {
        alert("Please log in to manage your favorite templates.");
      } else {
        alert("Unable to remove favorite. Please try again.");
      }
    } finally {
      setProcessingFavoriteIds((prev) => {
        const updated = new Set(prev);
        updated.delete(templateId);
        return updated;
      });
    }
  };

  // Format updated date
  const formatDate = (date) => {
    if (!date) return "Recently updated";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="ml-64 min-h-screen bg-slate-50 px-4 pb-24 pt-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />

              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                Your Workspace
              </span>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              My Resumes
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
              Manage your resumes and keep your favorite templates close at
              hand.
            </p>
          </div>

          <NavLink
            to="/templates"
            className="group inline-flex w-fit items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-600"
          >
            <Plus size={17} />
            <span>Create Resume</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </NavLink>
        </div>

        {/* MY RESUMES */}
        <section className="mb-12">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                My Resumes
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Resumes you have created and edited
              </p>
            </div>

            {!resumesLoading && resumes.length > 0 && (
              <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-500 ring-1 ring-slate-200">
                {resumes.length}{" "}
                {resumes.length === 1 ? "resume" : "resumes"}
              </span>
            )}
          </div>

          {/* Resume Loading */}
          {resumesLoading ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="animate-pulse rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="mb-4 h-48 rounded-xl bg-slate-200" />
                  <div className="h-4 w-3/4 rounded bg-slate-200" />
                  <div className="mt-3 h-3 w-1/2 rounded bg-slate-200" />
                </div>
              ))}
            </div>
          ) : resumeError ? (
            <div className="rounded-2xl border border-red-200 bg-white px-6 py-12 text-center">
              <p className="text-sm text-red-500">{resumeError}</p>
            </div>
          ) : resumes.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {resumes.map((resume) => {
                const fileUrl = resume.editedUrl || resume.originalUrl;

                return (
                  <div
                    key={resume.id}
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                  >
                    {/* Resume Preview */}
                    <div className="relative mb-4 flex h-48 items-center justify-center overflow-hidden rounded-xl bg-slate-100">
                      <FileText
                        size={48}
                        strokeWidth={1.4}
                        className="text-slate-300"
                      />

                      <span className="absolute bottom-3 rounded-full bg-white px-3 py-1 text-[10px] font-semibold uppercase text-slate-500 shadow-sm">
                        {resume.format || "Resume"}
                      </span>
                    </div>

                    {/* Resume Info */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-slate-900">
                          {resume.title || resume.fileName || "My Resume"}
                        </h3>

                        <p className="mt-1 text-xs text-slate-500">
                          Updated {formatDate(resume.updatedAt)}
                        </p>
                      </div>

                      {resume.atsScore !== null &&
                        resume.atsScore !== undefined && (
                          <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                            ATS {resume.atsScore}
                          </span>
                        )}
                    </div>

                    {/* Resume Actions */}
                    <div className="mt-4 flex gap-2">
                      {fileUrl ? (
                        <>
                          <a
                            href={fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 py-2 text-xs font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                          >
                            <ExternalLink size={14} />
                            Open
                          </a>

                          <a
                            href={fileUrl}
                            download={resume.fileName || "resume"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-900 py-2 text-xs font-medium text-white transition hover:bg-blue-600"
                          >
                            <Download size={14} />
                            Download
                          </a>
                        </>
                      ) : (
                        <p className="w-full rounded-lg bg-slate-50 py-2 text-center text-xs text-slate-400">
                          Resume file unavailable
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <FileText size={25} strokeWidth={1.6} />
              </div>

              <h3 className="mt-5 text-sm font-semibold text-slate-900">
                No resumes yet
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-500">
                Your created and edited resumes will appear here. Start with
                one of our professionally designed templates.
              </p>

              <NavLink
                to="/templates"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white transition hover:bg-blue-600"
              >
                <Plus size={15} />
                Create your first resume
              </NavLink>
            </div>
          )}
        </section>

        {/* STARRED TEMPLATES */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-semibold text-slate-900">
                  Starred Templates
                </h2>

                <Star
                  size={15}
                  className="fill-amber-400 text-amber-400"
                />
              </div>

              <p className="mt-1 text-xs text-slate-500">
                Templates you saved for later
              </p>
            </div>

            {!favoritesLoading && starredTemplates.length > 0 && (
              <NavLink
                to="/templates"
                className="group flex items-center gap-1 text-xs font-medium text-slate-500 transition hover:text-blue-600"
              >
                View all
                <ArrowRight
                  size={13}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </NavLink>
            )}
          </div>

          {/* Favorites Loading */}
          {favoritesLoading ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="animate-pulse rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="h-56 rounded-xl bg-slate-200" />
                  <div className="mt-4 h-4 w-3/4 rounded bg-slate-200" />
                  <div className="mt-3 h-3 w-full rounded bg-slate-200" />
                </div>
              ))}
            </div>
          ) : favoriteError ? (
            <div className="rounded-2xl border border-red-200 bg-white px-6 py-12 text-center">
              <p className="text-sm text-red-500">{favoriteError}</p>
            </div>
          ) : starredTemplates.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {starredTemplates.map((template) => {
                const isProcessing = processingFavoriteIds.has(template.id);

                return (
                  <div
                    key={template.id}
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                  >
                    {/* Template Preview */}
                    <div className="relative flex h-56 items-center justify-center overflow-hidden bg-slate-100">
                      <FileText
                        size={45}
                        strokeWidth={1.3}
                        className="text-slate-300"
                      />

                      <span className="absolute bottom-3 rounded-full bg-white px-3 py-1 text-[10px] font-semibold uppercase text-slate-500 shadow-sm">
                        {template.filePath?.split(".").pop() || "Template"}
                      </span>

                      {/* Remove Favorite */}
                      <button
                        type="button"
                        onClick={() => removeFavorite(template.id)}
                        disabled={isProcessing}
                        title="Remove from favorites"
                        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-amber-400 shadow-sm backdrop-blur transition hover:scale-110 hover:bg-white disabled:cursor-wait"
                      >
                        {isProcessing ? (
                          <Loader2 size={16} className="animate-spin" />
                        ) : (
                          <Star size={15} className="fill-current" />
                        )}
                      </button>
                    </div>

                    {/* Template Info */}
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-slate-900">
                            {template.name}
                          </h3>

                          <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">
                            {template.description}
                          </p>
                        </div>

                        <Sparkles
                          size={16}
                          className="shrink-0 text-blue-500"
                        />
                      </div>

                      <a
                        href={template.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 py-2 text-xs font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                      >
                        Use Template
                        <ArrowRight size={14} />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-400">
                <Star size={25} strokeWidth={1.6} />
              </div>

              <h3 className="mt-5 text-sm font-semibold text-slate-900">
                No starred templates
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-500">
                Star your favorite resume templates and they will appear here
                for quick access.
              </p>

              <NavLink
                to="/templates"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white transition hover:bg-blue-600"
              >
                <Star size={14} />
                Explore templates
              </NavLink>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default MyResumes;