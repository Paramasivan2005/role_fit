import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FiArrowRight,
  FiEye,
  FiFileText,
  FiStar,
  FiHeart,
} from "react-icons/fi";
import { Loader2 } from "lucide-react";
import ENV from "../../config/env";
import DocViewer, { DocViewerRenderers } from "@cyntler/react-doc-viewer";

const Templates = () => {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const [showFavorites, setShowFavorites] = useState(false);

  const [favoriteIds, setFavoriteIds] = useState(new Set());
  const [favoritesLoading, setFavoritesLoading] = useState(true);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [processingFavoriteId, setProcessingFavoriteId] = useState(null);

  // Fetch all templates
  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const response = await axios.get(`${ENV.API_URL}/api/templates`);

        setTemplates(response.data.templates || []);
      } catch (err) {
        console.error("Failed to fetch templates:", err);
        setError("Unable to load templates.");
      } finally {
        setLoading(false);
      }
    };

    fetchTemplates();
  }, []);

  // Fetch logged-in user's favorites from PostgreSQL
  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const response = await axios.get(
          `${ENV.API_URL}/api/templates/favorites`,
          {
            withCredentials: true,
          },
        );

        const favoriteTemplates = response.data.templates || [];

        const ids = favoriteTemplates.map((template) => template.id);

        setFavoriteIds(new Set(ids));
      } catch (err) {
        if (err.response?.status !== 401) {
          console.error("Failed to fetch favorites:", err);
        }
      } finally {
        setFavoritesLoading(false);
      }
    };

    fetchFavorites();
  }, []);

  // Add or remove favorite
  const toggleFavorite = async (templateId) => {
    const isFavorite = favoriteIds.has(templateId);

    // 1. Update UI immediately
    setFavoriteIds((prev) => {
      const updated = new Set(prev);

      if (isFavorite) {
        updated.delete(templateId);
      } else {
        updated.add(templateId);
      }

      return updated;
    });

    // 2. Show loading for this particular star
    setProcessingFavoriteId(templateId);

    try {
      if (isFavorite) {
        await axios.delete(
          `${ENV.API_URL}/api/templates/${templateId}/favorite`,
          { withCredentials: true },
        );
      } else {
        await axios.post(
          `${ENV.API_URL}/api/templates/${templateId}/favorite`,
          {},
          { withCredentials: true },
        );
      }
    } catch (error) {
      // 3. Revert UI if API fails
      setFavoriteIds((prev) => {
        const updated = new Set(prev);

        if (isFavorite) {
          updated.add(templateId);
        } else {
          updated.delete(templateId);
        }

        return updated;
      });

      if (error.response?.status === 401) {
        alert("Please log in to save your favorite templates.");
      } else {
        alert("Unable to update favorite. Please try again.");
      }
    } finally {
      setProcessingFavoriteId(null);
    }
  };

  // use template handler
  const handleUseTemplate = (template) => {
    navigate(`/resume-builder/${template.id}`, {
      state: {
        template,
      },
    });
  };

  // Favorite count
  const favoriteCount = favoriteIds.size;

  // Filter templates
  const displayedTemplates = useMemo(() => {
    return showFavorites
      ? templates.filter((template) => favoriteIds.has(template.id))
      : templates;
  }, [templates, favoriteIds, showFavorites]);

  // Loading state
  if (loading) {
    return (
      <section className="min-h-screen bg-[#f7f7f5] px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-xl space-y-4 text-center">
            <div className="mx-auto h-5 w-28 animate-pulse rounded-full bg-gray-200" />
            <div className="mx-auto h-10 w-72 animate-pulse rounded-lg bg-gray-200" />
            <div className="mx-auto h-4 w-80 max-w-full animate-pulse rounded bg-gray-200" />
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-3xl border border-gray-200 bg-white"
              >
                <div className="h-90 animate-pulse bg-gray-200" />

                <div className="space-y-4 p-5">
                  <div className="h-5 w-3/4 animate-pulse rounded bg-gray-200" />
                  <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
                  <div className="h-11 animate-pulse rounded-xl bg-gray-200" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-[#f7f7f5] px-5">
        <div className="rounded-3xl border border-gray-200 bg-white p-10 text-center shadow-sm">
          <FiFileText className="mx-auto text-4xl text-gray-400" />

          <p className="mt-4 text-sm font-medium text-red-500">{error}</p>

          <button
            onClick={() => window.location.reload()}
            className="mt-5 rounded-xl bg-gray-950 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800"
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#f7f7f5] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="relative mb-12 overflow-hidden rounded-4xl border border-gray-200 bg-white px-6 py-14 text-center shadow-sm sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-amber-100/50 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-gray-100 blur-3xl" />

          <div className="relative">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-gray-600">
              <FiStar className="text-amber-500" />
              The Resume Collection
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-gray-950 sm:text-6xl">
              Your next opportunity
              <br />
              starts with a{" "}
              <span className="font-serif italic text-amber-600">
                great resume.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
              Discover professionally designed, ATS-friendly resume templates.
              Choose a style that represents your skills, experience and
              ambitions.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-gray-500">
              <span className="rounded-full bg-gray-100 px-4 py-2">
                ATS Friendly
              </span>

              <span className="rounded-full bg-gray-100 px-4 py-2">
                Professional Designs
              </span>

              <span className="rounded-full bg-gray-100 px-4 py-2">
                Easy to Use
              </span>
            </div>
          </div>
        </div>

        {/* Collection Toolbar */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
              Explore designs
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-950">
              Find your perfect template
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {templates.length} templates available
            </p>
          </div>

          {/* Filters */}
          <div className="flex w-full items-center gap-2 rounded-2xl border border-gray-200 bg-white p-1.5 shadow-sm sm:w-auto">
            <button
              onClick={() => setShowFavorites(false)}
              className={`flex-1 rounded-xl px-5 py-3 text-sm font-semibold transition-all sm:flex-none ${
                !showFavorites
                  ? "bg-gray-950 text-white shadow-sm"
                  : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              All Templates
            </button>

            <button
              onClick={() => setShowFavorites(true)}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all sm:flex-none ${
                showFavorites
                  ? "bg-gray-950 text-white shadow-sm"
                  : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <FiHeart className={showFavorites ? "text-amber-400" : ""} />
              Favorites
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] ${
                  showFavorites
                    ? "bg-white/15 text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {favoriteCount}
              </span>
            </button>
          </div>
        </div>

        {/* Favorites loading */}
        {showFavorites && favoritesLoading ? (
          <div className="rounded-4xl border border-gray-200 bg-white px-6 py-20 text-center shadow-sm">
            <p className="text-sm text-gray-500">
              Loading your favorite templates...
            </p>
          </div>
        ) : displayedTemplates.length === 0 ? (
          /* Empty State */
          <div className="rounded-4xl border border-gray-200 bg-white px-6 py-20 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50">
              <FiStar className="text-3xl text-amber-500" />
            </div>

            <h3 className="mt-6 text-xl font-bold text-gray-900">
              {showFavorites
                ? "No favorite templates yet"
                : "No templates available"}
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
              {showFavorites
                ? "Tap the star icon on any template to save it to your personal collection."
                : "Please check back later for new templates."}
            </p>

            {showFavorites && (
              <button
                onClick={() => setShowFavorites(false)}
                className="mt-6 rounded-xl bg-gray-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
              >
                Explore Templates
              </button>
            )}
          </div>
        ) : (
          /* Template Grid */
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {displayedTemplates.map((template, index) => {
              const fileUrl = template.fileUrl || "";
              const cleanUrl = fileUrl.split(/[?#]/)[0].toLowerCase();

              const isPdf = cleanUrl.endsWith(".pdf");
              const isDocx = cleanUrl.endsWith(".docx");

              const isFavorite = favoriteIds.has(template.id);
              const isProcessing = processingFavoriteId === template.id;

              return (
                <article
                  key={template.id}
                  className="group overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-xl"
                >
                  {/* Preview */}
                  <div className="relative h-90 overflow-hidden bg-[#f0f0ed] sm:h-105">
                    {/* Template Number */}
                    <div className="absolute left-4 top-4 z-20 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-[10px] font-bold tracking-widest text-gray-600 shadow-sm backdrop-blur">
                      DESIGN {String(index + 1).padStart(2, "0")}
                    </div>

                    {/* Favorite Button */}
                    <button
                      type="button"
                      onClick={() => toggleFavorite(template.id)}
                      disabled={isProcessing}
                      className="absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white/95 shadow-md backdrop-blur transition-all duration-200 hover:scale-110 hover:bg-white disabled:cursor-wait disabled:opacity-80"
                      title={
                        isFavorite
                          ? "Remove from favorites"
                          : "Add to favorites"
                      }
                    >
                      {isProcessing ? (
                        <Loader2 className="h-5 w-5 animate-spin text-amber-500" />
                      ) : (
                        <FiStar
                          className={`h-5 w-5 transition-colors duration-200 ${
                            isFavorite
                              ? "fill-amber-400 text-amber-400"
                              : "text-gray-400 hover:text-amber-500"
                          }`}
                        />
                      )}
                    </button>

                    {/* PDF Preview */}
                    {isPdf && (
                      <>
                        {/* Desktop */}
                        <iframe
                          src={`${fileUrl}#page=1&toolbar=0&navpanes=0`}
                          title={template.name}
                          className="hidden h-full w-full border-0 bg-white md:block"
                          loading="lazy"
                        />

                        {/* Mobile */}
                        <div className="flex h-full flex-col items-center justify-center px-6 text-center md:hidden">
                          <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-gray-200 bg-white shadow-sm">
                            <FiFileText className="text-4xl text-gray-400" />
                          </div>

                          <span className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-600">
                            PDF Document
                          </span>

                          <h3 className="mt-2 max-w-full text-lg font-bold text-gray-900">
                            {template.name}
                          </h3>

                          <p className="mt-2 text-xs leading-5 text-gray-500">
                            Professionally designed resume template. Open to
                            explore the complete design.
                          </p>

                          <a
                            href={fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 flex items-center gap-2 rounded-xl bg-gray-950 px-5 py-3 text-xs font-semibold text-white transition hover:bg-gray-800"
                          >
                            <FiEye size={15} />
                            Open PDF Preview
                          </a>
                        </div>
                      </>
                    )}

                    {/* DOCX Preview */}
                    {isDocx && (
                      <DocViewer
                        documents={[
                          {
                            uri: fileUrl,
                            fileType: "docx",
                            fileName: template.name,
                          },
                        ]}
                        pluginRenderers={DocViewerRenderers}
                        style={{
                          height: "100%",
                          width: "100%",
                        }}
                        config={{
                          header: {
                            disableHeader: true,
                            disableFileName: true,
                          },
                        }}
                      />
                    )}

                    {/* Unsupported */}
                    {!isPdf && !isDocx && (
                      <div className="flex h-full flex-col items-center justify-center p-5 text-center">
                        <FiFileText className="text-5xl text-gray-400" />

                        <p className="mt-4 text-sm text-gray-500">
                          Preview is not available for this file type.
                        </p>
                      </div>
                    )}

                    {/* Bottom Gradient */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-black/10 to-transparent" />
                  </div>

                  {/* Template Details */}
                  <div className="p-5">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#f4f4f1] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-600">
                        Professional
                      </span>

                      <span className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        ATS Friendly
                      </span>
                    </div>

                    <h3 className="text-lg font-bold tracking-tight text-gray-950">
                      {template.name}
                    </h3>

                    <p className="mt-2 min-h-10 line-clamp-2 text-xs leading-5 text-gray-500">
                      {template.description}
                    </p>

                    {/* Action */}
                    <button
                      type="button"
                      onClick={() => handleUseTemplate(template)}
                      className="mt-5 flex w-full items-center justify-between rounded-xl bg-gray-950 px-4 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-amber-600 active:scale-[0.98]"
                    >
                      <span>Use This Template</span>

                      <FiArrowRight
                        size={17}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Footer */}
        <div className="mt-16 border-t border-gray-200 pt-8 text-center">
          <p className="text-xs leading-6 text-gray-400">
            Designed to help you stand out.
            <span className="mx-2 text-amber-500">✦</span>
            Powered by RoleFit.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Templates;
