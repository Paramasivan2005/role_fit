import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiArrowRight, FiEye, FiFileText } from "react-icons/fi";
import ENV from "../../config/env";
import DocViewer, { DocViewerRenderers } from "@cyntler/react-doc-viewer";

const Templates = () => {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const response = await axios.get(
          `${ENV.API_URL}/api/templates`
        );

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

  // Loading skeleton
  if (loading) {
    return (
      <section className="min-h-screen bg-[#fafafa] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <div className="mx-auto h-4 w-28 animate-pulse rounded-full bg-gray-200" />
            <div className="mx-auto mt-5 h-10 w-80 max-w-full animate-pulse rounded-lg bg-gray-200" />
            <div className="mx-auto mt-4 h-4 w-full max-w-md animate-pulse rounded-full bg-gray-200" />
          </div>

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

  // Error state
  if (error) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-[#fafafa] px-6">
        <div className="rounded-2xl border border-red-100 bg-white px-10 py-8 text-center shadow-sm">
          <p className="text-sm font-medium text-red-500">{error}</p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-black"
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#fafafa] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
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

        {/* Template count */}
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

        {/* Empty state */}
        {templates.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center">
            <FiFileText className="mx-auto text-4xl text-gray-400" />
            <h3 className="mt-4 text-lg font-semibold text-gray-900">
              No templates available
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Please check back later.
            </p>
          </div>
        ) : (
          /* Template grid */
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {templates.map((template) => {
              // Determine the file type from its URL.
              const fileUrl = template.fileUrl || "";
              const cleanUrl = fileUrl.split(/[?#]/)[0].toLowerCase();

              const isPdf = cleanUrl.endsWith(".pdf");
              const isDocx = cleanUrl.endsWith(".docx");

              return (
                <div
                  key={template.id}
                  className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-2xl"
                >
                  {/* Preview */}
                  <div className="relative h-107.5 overflow-hidden bg-gray-100">
                    {isPdf && (
                      <iframe
                        loading="lazy"
                        src={`${fileUrl}#toolbar=0&navpanes=0`}
                        title={template.name}
                        className="h-full w-full border-0"
                      />
                    )}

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

                    {!isPdf && !isDocx && (
                      <div className="flex h-full flex-col items-center justify-center p-5 text-center">
                        <FiFileText className="text-4xl text-gray-400" />

                        <p className="mt-3 text-sm text-gray-500">
                          Preview is not available for this file type.
                        </p>
                      </div>
                    )}

                    {/* Gradient overlay */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    {/* Preview button */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/20">
                      <a
                        href={fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex translate-y-3 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-gray-900 opacity-0 shadow-xl transition-all duration-300 hover:bg-gray-100 group-hover:translate-y-0 group-hover:opacity-100"
                      >
                        <FiEye size={16} />
                        Preview
                      </a>
                    </div>
                  </div>

                  {/* Template details */}
                  <div className="p-5">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-gray-600">
                        Professional
                      </span>

                      <span className="text-xs text-gray-400">
                        ATS Friendly
                      </span>
                    </div>

                    <h2 className="text-lg font-semibold tracking-tight text-gray-900">
                      {template.name}
                    </h2>

                    <p className="mt-2 min-h-10 line-clamp-2 text-sm leading-5 text-gray-500">
                      {template.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => window.open(fileUrl, "_blank", "noopener,noreferrer")}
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
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Templates;