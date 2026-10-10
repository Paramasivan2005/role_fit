import React from "react";

import { NavLink } from "react-router-dom";

import {
  Plus,
  FileText,
  MoreHorizontal,
  Pencil,
  Download,
  Trash2,
  Star,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const MyResumes = () => {
  // Temporary data
  // Later backend API data-வால் replace பண்ணலாம்
  const resumes = [
    // Example:
    // {
    //   id: 1,
    //   name: "Software Developer Resume",
    //   updatedAt: "2 hours ago",
    //   template: "Modern",
    // }
  ];

  const starredTemplates = [
    // Example:
    // {
    //   id: 1,
    //   name: "Modern Professional",
    //   description: "Clean and professional resume template",
    //   preview: "/templates/modern.png",
    // }
  ];

  return (
    <div className="ml-64 min-h-screen bg-slate-50 px-4 pb-24 pt-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* ================= HEADER ================= */}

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

          {/* Create Resume */}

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

        {/* ================= MY RESUMES ================= */}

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

            {resumes.length > 0 && (
              <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-500 ring-1 ring-slate-200">
                {resumes.length}{" "}
                {resumes.length === 1 ? "resume" : "resumes"}
              </span>
            )}
          </div>

          {resumes.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {resumes.map((resume) => (
                <div
                  key={resume.id}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                >
                  {/* Resume Preview */}

                  <div className="relative mb-4 flex h-48 items-center justify-center overflow-hidden rounded-xl bg-slate-100">
                    <FileText
                      size={48}
                      strokeWidth={1.4}
                      className="text-slate-300"
                    />

                    {/* Hover Overlay */}

                    <div className="absolute inset-0 flex items-center justify-center gap-2 bg-slate-900/60 opacity-0 transition duration-200 group-hover:opacity-100">
                      <button
                        type="button"
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
                        title="Edit"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
                        title="Download"
                      >
                        <Download size={16} />
                      </button>

                      <button
                        type="button"
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-red-500 transition hover:bg-red-50"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Resume Info */}

                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-slate-900">
                        {resume.name}
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        Updated {resume.updatedAt}
                      </p>
                    </div>

                    <button
                      type="button"
                      className="shrink-0 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                      <MoreHorizontal size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Empty State */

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

        {/* ================= STARRED TEMPLATES ================= */}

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

            {starredTemplates.length > 0 && (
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

          {starredTemplates.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {starredTemplates.map((template) => (
                <div
                  key={template.id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                >
                  {/* Template Preview */}

                  <div className="relative h-56 overflow-hidden bg-slate-100">
                    {template.preview ? (
                      <img
                        src={template.preview}
                        alt={template.name}
                        className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <FileText
                          size={45}
                          strokeWidth={1.3}
                          className="text-slate-300"
                        />
                      </div>
                    )}

                    {/* Star */}

                    <button
                      type="button"
                      className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-amber-400 shadow-sm backdrop-blur transition hover:bg-white"
                    >
                      <Star
                        size={15}
                        className="fill-current"
                      />
                    </button>
                  </div>

                  {/* Template Info */}

                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-semibold text-slate-900">
                          {template.name}
                        </h3>

                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {template.description}
                        </p>
                      </div>

                      <Sparkles
                        size={16}
                        className="shrink-0 text-blue-500"
                      />
                    </div>

                    <NavLink
                      to={`/templates/${template.id}`}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 py-2 text-xs font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                    >
                      Use Template
                      <ArrowRight size={14} />
                    </NavLink>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Empty State */

            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-400">
                <Star
                  size={25}
                  strokeWidth={1.6}
                />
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