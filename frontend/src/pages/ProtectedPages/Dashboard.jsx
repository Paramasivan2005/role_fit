import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import { BiAnalyse } from "react-icons/bi";
import { FaRegFileAlt } from "react-icons/fa";
import { RxUpdate } from "react-icons/rx";
import { IoMdEye } from "react-icons/io";
import { MdKeyboardArrowRight } from "react-icons/md";
import { IoSearchOutline } from "react-icons/io5";
import { LuFilePlus2 } from "react-icons/lu";
import { MdOutlineMail } from "react-icons/md";

const Dashboard = () => {
  const [latestResume, setLatestResume] = useState(null);
  const [loadingResume, setLoadingResume] = useState(true);

  const [latestJobMatches, setLatestJobMatches] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(true);

  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // ================= FETCH LOGGED-IN USER =================

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_API}/api/profile`,
          {
            withCredentials: true,
          },
        );

        if (response.data.success) {
          setUser(response.data.profile);
        }
      } catch (error) {
        console.error(
          "Failed to fetch user:",
          error.response?.data || error.message,
        );
      }
    };

    fetchUser();
  }, []);

  // ================= FETCH LATEST RESUME =================

  useEffect(() => {
    const fetchLatestResume = async () => {
      try {
        console.log("Fetching latest resume...");

        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_API}/api/ai-analyzer/latest-resume`,
          { withCredentials: true },
        );

        console.log("Latest resume response:", response.data);

        setLatestResume(response.data.data);
      } catch (error) {
        console.error(
          "Latest resume API error:",
          error.response?.status,
          error.response?.data || error.message,
        );
      } finally {
        setLoadingResume(false);
      }
    };

    fetchLatestResume();
  }, []);

  // ================= FETCH LATEST JOB MATCHES =================

  useEffect(() => {
    const fetchLatestJobMatches = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_API}/api/analyze-job/history`,
          { withCredentials: true },
        );

        setLatestJobMatches((response.data.data || []).slice(0, 5));
      } catch (error) {
        console.error(
          "Latest job matches API error:",
          error.response?.data || error.message,
        );
      } finally {
        setLoadingJobs(false);
      }
    };

    fetchLatestJobMatches();
  }, []);

  // ================= ATS SCORE =================

  const atsScore = latestResume?.atsScore ?? null;

  // ================= FORMAT DATE =================

  const formatUpdatedAt = (date) => {
    if (!date) return "Not available";

    const updatedAt = new Date(date);

    if (Number.isNaN(updatedAt.getTime())) {
      return "Not available";
    }

    return updatedAt.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  // ================= PREVIEW RESUME =================

  const handlePreviewResume = () => {
    if (!latestResume?.originalUrl) {
      console.error("Resume URL not found");
      return;
    }

    window.open(latestResume.originalUrl, "_blank", "noopener,noreferrer");
  };

  // ================= GREETING =================

  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) {
      return "Good Morning";
    }

    if (hour < 17) {
      return "Good Afternoon";
    }

    if (hour < 21) {
      return "Good Evening";
    }

    return "Good Night";
  };

  // ================= QUICK ACTIONS =================

  const quickActions = [
    {
      icon: <LuFilePlus2 />,
      title: "Create Resume",
      path: "/resume-builder",
    },
    {
      icon: <IoSearchOutline />,
      title: "Analyze Job",
      path: "/analyze-job",
    },
    {
      icon: <FaRegFileAlt />,
      title: "Check ATS Score",
      path: "/ai-analyzer",
    },
    {
      icon: <MdOutlineMail />,
      title: "Create Cover Letter",
      path: "/cover-letter",
    },
  ];

  return (
    <div className="md:ml-18 lg:ml-64 px-4 sm:px-6 lg:px-10">
      <div>
        {/* ================= TOP SECTION ================= */}

        <div className="w-full max-w-7xl mx-auto py-5 flex flex-col sm:flex-row gap-4 sm:gap-0 sm:items-center justify-between">
          {/* Greeting */}

          <div>
            <h1 className="outfit text-2xl sm:text-3xl">
              {getGreeting()}, {user?.name || "User"} 👋
            </h1>

            <p className="pt-1 text-sm sm:text-base text-slate-600">
              Ready to create a resume that matches your next opportunity?
            </p>
          </div>

          {/* Analyze Job Button */}

          <div>
            <button
              onClick={() => navigate("/analyze-job")}
              className="arimo rounded-md px-4 py-2 flex gap-1 items-center justify-center bg-blue-600 hover:bg-blue-700 duration-200 text-white cursor-pointer"
            >
              <BiAnalyse />
              <span>Analyze a Job</span>
            </button>
          </div>
        </div>

        {/* ================= MASTER CONTENT ================= */}

        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-6 pb-10">
          {/* ================= LEFT SECTION ================= */}

          <div className="min-w-0">
            {/* ================= MASTER RESUME ================= */}

            <div className="w-full max-w-3xl border border-slate-200 shadow-sm rounded-lg p-4 sm:p-5">
              {loadingResume ? (
                <div className="py-8 text-center text-slate-500">
                  Loading your latest resume...
                </div>
              ) : latestResume ? (
                <>
                  {/* Resume Header */}
                  <div className="flex justify-between gap-3">
                    <div className="flex gap-2 min-w-0">
                      <div className="shrink-0">
                        <div className="bg-blue-100 text-blue-600 rounded-lg p-3 w-fit">
                          <FaRegFileAlt size={23} />
                        </div>
                      </div>

                      <div className="min-w-0">
                        <h2 className="text-lg sm:text-2xl font-medium truncate">
                          {latestResume.fileName ||
                            latestResume.title ||
                            "My Resume"}
                        </h2>

                        <div className="flex flex-wrap items-center gap-2 text-xs text-gray-700 mt-2">
                          <RxUpdate />

                          <span>
                            Last updated:{" "}
                            {formatUpdatedAt(latestResume.updatedAt)}
                          </span>

                          <span className="bg-green-100 text-green-700 px-1.5 py-0.5 rounded">
                            Updated
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* ATS Score */}
                    <div className="text-right shrink-0">
                      <span className="text-xl sm:text-2xl text-blue-600 font-semibold">
                        {atsScore !== null ? `${atsScore}%` : "--"}
                      </span>

                      <p className="text-xs text-slate-500">ATS Score</p>
                    </div>
                  </div>

                  {/* ATS Progress Bar */}
                  <div className="w-full h-1.5 my-5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min(100, Math.max(0, atsScore ?? 0))}%`,
                      }}
                    />
                  </div>

                  {/* Resume Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      onClick={() => navigate("/resume-builder")}
                      className="cursor-pointer hover:scale-[1.02] duration-300 px-4 py-2 bg-white border border-slate-200 shadow-sm rounded-md"
                    >
                      Edit Resume
                    </button>

                    <button
                      onClick={handlePreviewResume}
                      disabled={!latestResume.originalUrl}
                      className="cursor-pointer hover:scale-[1.02] duration-300 flex gap-1 items-center justify-center px-4 py-2 bg-blue-50 border border-slate-200 shadow-sm rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <IoMdEye size={20} />
                      Preview
                    </button>
                  </div>
                </>
              ) : (
                /* Empty State */
                <div className="py-8 text-center">
                  <FaRegFileAlt
                    size={35}
                    className="mx-auto text-slate-400 mb-3"
                  />

                  <h2 className="text-lg font-medium text-slate-800">
                    No Resume Found
                  </h2>

                  <p className="text-sm text-slate-500 mt-1">
                    Upload or create your first resume to get started.
                  </p>

                  <button
                    onClick={() => navigate("/resume-builder")}
                    className="mt-4 px-5 py-2 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700"
                  >
                    Create Resume
                  </button>
                </div>
              )}
            </div>

            {/* ================= LATEST JOB MATCHES ================= */}

            <div className="w-full max-w-3xl mt-7">
              {/* Heading */}

              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg sm:text-xl font-medium">
                  Latest Job Matches
                </h2>

                {!loadingJobs && latestJobMatches.length > 0 && (
                  <button
                    onClick={() => navigate("/job-analysis-history")}
                    className="text-xs sm:text-sm text-blue-600 hover:text-blue-800 cursor-pointer"
                  >
                    View All
                  </button>
                )}
              </div>

              {/* Loading State */}

              {loadingJobs ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[1, 2, 3, 4].map((item) => (
                    <div
                      key={item}
                      className="border border-slate-200 rounded-lg p-3 animate-pulse"
                    >
                      {/* Job Header */}
                      <div className="flex justify-between gap-3">
                        <div className="flex-1 space-y-3 min-w-0">
                          <div className="h-4 w-3/4 bg-slate-200 rounded" />
                          <div className="h-3 w-1/2 bg-slate-100 rounded" />
                        </div>

                        {/* Icon */}
                        <div className="w-9 h-9 bg-slate-100 rounded-md shrink-0" />
                      </div>

                      {/* Analysis Date */}
                      <div className="flex items-center gap-2 mt-5">
                        <div className="h-3 w-3 bg-slate-200 rounded-full" />
                        <div className="h-3 w-28 bg-slate-100 rounded" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : latestJobMatches.length === 0 ? (
                /* Empty State */

                <div className="border border-slate-200 rounded-lg p-6 text-center">
                  <IoSearchOutline
                    size={30}
                    className="mx-auto text-slate-400 mb-2"
                  />

                  <h3 className="font-medium text-slate-800">
                    No Job Matches Yet
                  </h3>

                  <p className="text-sm text-slate-500 mt-1">
                    Analyze a job description to see your latest job matches
                    here.
                  </p>

                  <button
                    onClick={() => navigate("/analyze-job")}
                    className="mt-4 px-4 py-2 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700"
                  >
                    Analyze a Job
                  </button>
                </div>
              ) : (
                /* Job Records */

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {latestJobMatches.map((job) => (
                    <div
                      key={job.id}
                      onClick={() => navigate(`/job-analysis/${job.id}`)}
                      className="border border-slate-200 rounded-lg p-3 hover:shadow-md hover:border-blue-300 duration-200 cursor-pointer"
                    >
                      {/* Job Header */}

                      <div className="flex justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-medium truncate">
                            {job.jobTitle || "Untitled Position"}
                          </h3>

                          <p className="text-xs text-slate-500 mt-1">
                            {job.company || "Company not specified"}
                          </p>
                        </div>

                        <span className="shrink-0 text-blue-600 bg-blue-50 rounded-md p-2">
                          <BiAnalyse size={18} />
                        </span>
                      </div>

                      {/* Analysis Date */}

                      <div className="flex items-center gap-1 mt-4 text-xs text-slate-500">
                        <RxUpdate />

                        <span>
                          Analyzed on {formatUpdatedAt(job.createdAt)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ================= RIGHT SECTION ================= */}

          <div className="w-full max-w-sm lg:max-w-none">
            {/* ================= QUICK ACTIONS ================= */}

            <div className="border border-slate-200 rounded-lg p-4 sm:p-5 shadow-sm">
              <h2 className="text-lg sm:text-xl font-medium mb-4">
                Quick Actions
              </h2>

              <div className="flex flex-col gap-2">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => navigate(action.path)}
                    className="w-full flex items-center justify-between px-3 py-3 border border-slate-200 rounded-md hover:bg-slate-50 hover:border-slate-300 duration-200 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-blue-600 bg-blue-50 p-2 rounded-md">
                        {action.icon}
                      </span>

                      <span className="text-sm">{action.title}</span>
                    </div>

                    <MdKeyboardArrowRight
                      size={20}
                      className="text-slate-400"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
