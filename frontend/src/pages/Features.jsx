import React from "react";
import {
  FiArrowRight,
  FiBarChart2,
  FiCheckCircle,
  FiChevronRight,
  FiFileText,
  FiLayers,
  FiSearch,
  FiSettings,
  FiShield,
  FiStar,
  FiTarget,
  FiTrendingUp,
  FiUploadCloud,
  FiZap,
} from "react-icons/fi";

const Features = () => {
  const features = [
    {
      icon: FiTarget,
      title: "AI Resume Analysis",
      description:
        "Analyze your resume with AI and understand how well it matches your target job.",
      tag: "AI POWERED",
    },
    {
      icon: FiBarChart2,
      title: "ATS Score",
      description:
        "Get a clear ATS compatibility score and identify the areas that need improvement.",
      tag: "SMART SCORING",
    },
    {
      icon: FiSearch,
      title: "Keyword Matching",
      description:
        "Compare your resume with a job description and discover important missing keywords.",
      tag: "JOB MATCH",
    },
    {
      icon: FiFileText,
      title: "Professional Templates",
      description:
        "Choose from clean, professional and ATS-friendly resume templates.",
      tag: "TEMPLATES",
    },
    {
      icon: FiStar,
      title: "AI Suggestions",
      description:
        "Get actionable suggestions to improve your resume content and make it more relevant.",
      tag: "AI INSIGHTS",
    },
    {
      icon: FiZap,
      title: "Fast Resume Building",
      description:
        "Build and improve your resume faster with a simple and focused workflow.",
      tag: "PRODUCTIVITY",
    },
  ];

  const steps = [
    {
      number: "01",
      icon: FiUploadCloud,
      title: "Upload your resume",
      description:
        "Start with your existing resume or create one from scratch.",
    },
    {
      number: "02",
      icon: FiSearch,
      title: "Add the job description",
      description:
        "Paste the job description you're targeting.",
    },
    {
      number: "03",
      icon: FiTrendingUp,
      title: "Improve with AI",
      description:
        "Get your ATS score, keyword matches and personalized suggestions.",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#fafafa] text-gray-900">

      {/* =========================================================
          HERO
      ========================================================= */}

      <section className="relative px-5 pb-24 pt-20 sm:px-6 sm:pt-28">

        {/* Background glow */}

        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-125 w-175 -translate-x-1/2 rounded-full bg-gray-200/60 blur-3xl" />

        <div className="mx-auto max-w-5xl text-center">

          {/* Badge */}

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-gray-600 shadow-sm">
            <FiStar size={14} />
            POWERED BY AI
          </div>

          {/* Heading */}

          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Everything you need to
            <span className="block bg-linear-to-r from-gray-900 via-gray-600 to-gray-400 bg-clip-text text-transparent">
              build a better resume.
            </span>
          </h1>

          {/* Description */}

          <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-gray-500 sm:text-lg">
            RoleFit combines AI-powered resume analysis, ATS optimization,
            professional templates and job matching into one simple platform.
          </p>

          {/* CTA */}

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">

            <button
              type="button"
              className="group flex items-center gap-2 rounded-xl bg-gray-900 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-black hover:shadow-xl"
            >
              Build Your Resume

              <FiArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <button
              type="button"
              className="rounded-xl border border-gray-200 bg-white px-6 py-3.5 text-sm font-semibold text-gray-700 shadow-sm transition-all duration-300 hover:border-gray-300 hover:bg-gray-50"
            >
              Explore Templates
            </button>

          </div>

        </div>

      </section>


      {/* =========================================================
          STATS
      ========================================================= */}

      <section className="px-5 pb-24 sm:px-6">

        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm sm:grid-cols-3">

          <div className="border-b border-gray-200 px-6 py-7 text-center sm:border-b-0 sm:border-r">
            <p className="text-3xl font-bold text-gray-900">
              100%
            </p>
            <p className="mt-1 text-sm text-gray-500">
              ATS-focused workflow
            </p>
          </div>

          <div className="border-b border-gray-200 px-6 py-7 text-center sm:border-b-0 sm:border-r">
            <p className="text-3xl font-bold text-gray-900">
              AI
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Powered resume insights
            </p>
          </div>

          <div className="px-6 py-7 text-center">
            <p className="text-3xl font-bold text-gray-900">
              10+
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Professional templates
            </p>
          </div>

        </div>

      </section>


      {/* =========================================================
          FEATURES HEADER
      ========================================================= */}

      <section className="px-5 pb-10 sm:px-6">

        <div className="mx-auto max-w-7xl">

          <div className="max-w-2xl">

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
              Powerful Features
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Your resume,
              <span className="text-gray-400">
                {" "}but smarter.
              </span>
            </h2>

            <p className="mt-4 text-gray-500">
              Everything is designed to help you create a resume that is
              clear, relevant and ready for modern hiring systems.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================================
          FEATURE CARDS
      ========================================================= */}

      <section className="px-5 pb-28 sm:px-6">

        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {features.map((feature, index) => {

            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-xl"
              >

                {/* Number */}

                <span className="absolute right-6 top-6 text-xs font-bold text-gray-200">
                  0{index + 1}
                </span>

                {/* Icon */}

                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-gray-800 transition-all duration-300 group-hover:bg-gray-900 group-hover:text-white"
                >
                  <Icon size={21} />
                </div>

                {/* Tag */}

                <div className="mt-7 text-[10px] font-bold tracking-[0.15em] text-gray-400">
                  {feature.tag}
                </div>

                {/* Title */}

                <h3 className="mt-2 text-xl font-semibold text-gray-900">
                  {feature.title}
                </h3>

                {/* Description */}

                <p className="mt-3 text-sm leading-6 text-gray-500">
                  {feature.description}
                </p>

                {/* Bottom link */}

                <div className="mt-6 flex items-center gap-1 text-sm font-semibold text-gray-700">

                  Learn more

                  <FiChevronRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />

                </div>

              </div>
            );
          })}

        </div>

      </section>


      {/* =========================================================
          FEATURED AI SECTION
      ========================================================= */}

      <section className="px-5 pb-28 sm:px-6">

        <div className="mx-auto max-w-7xl">

          <div className="relative overflow-hidden rounded-3xl bg-gray-900 px-7 py-12 text-white sm:px-12 lg:px-16 lg:py-16">

            {/* Background circles */}

            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/5 blur-2xl" />

            <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

            <div className="relative grid items-center gap-12 lg:grid-cols-2">

              {/* Left */}

              <div>

                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                  <FiStar size={22} />
                </div>

                <span className="text-xs font-bold tracking-[0.2em] text-gray-400">
                  AI RESUME INTELLIGENCE
                </span>

                <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                  Know exactly what your resume is missing.
                </h2>

                <p className="mt-5 max-w-xl leading-7 text-gray-400">
                  RoleFit analyzes your resume against the job you're
                  targeting and highlights important keywords,
                  improvements and potential gaps.
                </p>

                <div className="mt-7 space-y-3">

                  {[
                    "Resume-to-job comparison",
                    "Missing keyword detection",
                    "Actionable improvement suggestions",
                    "ATS compatibility insights",
                  ].map((item) => (

                    <div
                      key={item}
                      className="flex items-center gap-3 text-sm text-gray-300"
                    >
                      <FiCheckCircle
                        size={17}
                        className="shrink-0 text-gray-400"
                      />

                      {item}
                    </div>

                  ))}

                </div>

              </div>


              {/* Right — Score UI */}

              <div className="relative">

                <div className="mx-auto max-w-sm rounded-2xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur">

                  <div className="flex items-center justify-between">

                    <div>
                      <p className="text-xs text-gray-500">
                        ATS ANALYSIS
                      </p>

                      <p className="mt-1 font-semibold">
                        Frontend Developer
                      </p>
                    </div>

                    <FiSettings className="text-gray-500" />
                  </div>


                  {/* Score */}

                  <div className="mt-7 flex items-center gap-5">

                    <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-8 border-white/10">
                      <div className="text-center">
                        <p className="text-2xl font-bold">
                          92
                        </p>
                        <p className="text-[9px] text-gray-500">
                          / 100
                        </p>
                      </div>
                    </div>

                    <div>

                      <p className="text-sm font-semibold">
                        Strong Match
                      </p>

                      <p className="mt-1 text-xs leading-5 text-gray-500">
                        Your resume matches most of the
                        important requirements.
                      </p>

                    </div>

                  </div>


                  {/* Progress */}

                  <div className="mt-7 space-y-4">

                    <div>
                      <div className="mb-2 flex justify-between text-xs">
                        <span className="text-gray-400">
                          Keywords
                        </span>
                        <span>94%</span>
                      </div>

                      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-[94%] rounded-full bg-white" />
                      </div>
                    </div>


                    <div>
                      <div className="mb-2 flex justify-between text-xs">
                        <span className="text-gray-400">
                          Experience
                        </span>
                        <span>89%</span>
                      </div>

                      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-[89%] rounded-full bg-white" />
                      </div>
                    </div>


                    <div>
                      <div className="mb-2 flex justify-between text-xs">
                        <span className="text-gray-400">
                          Skills
                        </span>
                        <span>93%</span>
                      </div>

                      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-[93%] rounded-full bg-white" />
                      </div>
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          HOW IT WORKS
      ========================================================= */}

      <section className="px-5 pb-28 sm:px-6">

        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
              Simple Workflow
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              From resume to job-ready.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-gray-500">
              A simple three-step workflow designed to make resume
              optimization faster and easier.
            </p>

          </div>


          <div className="grid gap-6 md:grid-cols-3">

            {steps.map((step) => {

              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="relative rounded-2xl border border-gray-200 bg-white p-7 shadow-sm"
                >

                  <div className="flex items-center justify-between">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-900 text-white">
                      <Icon size={19} />
                    </div>

                    <span className="text-sm font-bold text-gray-200">
                      {step.number}
                    </span>

                  </div>

                  <h3 className="mt-7 text-xl font-semibold">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    {step.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </section>


      {/* =========================================================
          FINAL CTA
      ========================================================= */}

      <section className="px-5 pb-20 sm:px-6">

        <div className="mx-auto max-w-5xl rounded-3xl border border-gray-200 bg-white px-7 py-14 text-center shadow-sm sm:px-10">

          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gray-900 text-white">
            <FiLayers size={21} />
          </div>

          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to build your next resume?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-gray-500">
            Create a professional resume, optimize it for ATS and
            make every application count.
          </p>

          <button
            type="button"
            className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-black hover:shadow-xl"
          >
            Get Stared

            <FiArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>

        </div>

      </section>

    </main>
  );
};

export default Features;