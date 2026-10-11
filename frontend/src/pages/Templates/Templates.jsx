import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiArrowRight, FiEye, FiFileText } from "react-icons/fi";
import ENV from "../../config/env";
import DocViewer, { DocViewerRenderers } from "@cyntler/react-doc-viewer";

const Templates = () => {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const extension = template.fileUrl
    .split("?")[0]
    .split(".")
    .pop()
    .toLowerCase();

  const isPdf = extension === "pdf";
  const isDocx = extension === "docx";

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const response = await axios.get(`${ENV.API_URL}/api/templates`);

        setTemplates(response.data.templates || []);
      } catch (error) {
        console.error("Failed to fetch templates:", error);
        setError("Unable to load templates.");
      } finally {
        setLoading(false);
      }
    };

    fetchTemplates();
  }, []);

  if (loading) {
    return (
      <section className="min-h-screen bg-[#fafafa] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          {/* Header Skeleton */}
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <div className="mx-auto h-4 w-28 animate-pulse rounded-full bg-gray-200" />

            <div className="mx-auto mt-5 h-10 w-80 animate-pulse rounded-lg bg-gray-200" />

            <div className="mx-auto mt-4 h-4 w-105 max-w-full animate-pulse rounded-full bg-gray-200" />
          </div>

          {/* Card Skeletons */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
              >
                <div className="h-107.5 animate-pulse bg-gray-200" />

                <div className="space-y-4 p-5">
                  <div className="h-5 w-3/4 animate-pulse rounded bg-gray-200" />
                  <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
                  <div className="h-11 w-full animate-pulse rounded-xl bg-gray-200" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-[#fafafa] px-6">
        <div className="rounded-2xl border border-red-100 bg-white px-10 py-8 text-center shadow-sm">
          <p className="text-sm font-medium text-red-500">{error}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#fafafa] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* ================= HEADER ================= */}

        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gray-600 shadow-sm">
            <FiFileText className="text-gray-500" />
            Resume Templates
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Build a resume that{" "}
            <span className="text-gray-500">gets noticed.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-500 sm:text-lg">
            Choose from professionally designed resume templates built to help
            you present your skills and experience with confidence.
          </p>
        </div>

        {/* ================= TEMPLATE COUNT ================= */}

        <div className="mb-7 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              All Templates
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {templates.length} professional templates available
            </p>
          </div>
        </div>

        {/* ================= TEMPLATE GRID ================= */}

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {templates.map((template) => (
            <div
              key={template.id}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-2xl"
            >
              {/* ================= PREVIEW ================= */}

              <div className="relative h-107.5 overflow-hidden bg-gray-100">
                {isPdf && (
                  <iframe
                    src={template.fileUrl}
                    title={template.name}
                    className="h-full w-full border-0"
                  />
                )}

                {isDocx && (
                  <DocViewer
                    documents={[
                      {
                        uri: template.fileUrl,
                        fileType: "docx",
                        fileName: template.name,
                      },
                    ]}
                    pluginRenderers={DocViewerRenderers}
                    style={{ height: "100%", width: "100%" }}
                  />
                )}

                {/* Gradient Overlay */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Preview Button */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/20">
                  <a
                    href={template.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex translate-y-3 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-gray-900 opacity-0 shadow-xl transition-all duration-300 hover:bg-gray-100 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <FiEye size={16} />
                    Preview
                  </a>
                </div>
              </div>

              {/* ================= DETAILS ================= */}

              <div className="p-5">
                {/* Category */}

                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-gray-600">
                    Professional
                  </span>

                  <span className="text-xs text-gray-400">ATS Friendly</span>
                </div>

                {/* Title */}

                <h2 className="text-lg font-semibold tracking-tight text-gray-900">
                  {template.name}
                </h2>

                {/* Description */}

                <p className="mt-2 min-h-10 line-clamp-2 text-sm leading-5 text-gray-500">
                  {template.description}
                </p>

                {/* Button */}

                <button
                  type="button"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-black hover:shadow-lg active:scale-[0.98]"
                >
                  Use This Template
                  <FiArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Templates;
