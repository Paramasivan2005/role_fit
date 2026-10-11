import React, { useRef, useState } from "react";

import { NavLink, useNavigate } from "react-router-dom";

import { authClient } from "../../lib/auth-client";
import NavigationLink from "../../components/NavigationComponents/NavigationLink";
import { LoaderCircle } from "lucide-react";

import {
  LayoutDashboard,
  FileText,
  Search,
  Sparkles,
  Settings,
  User,
  LogOut,
  Plus,
  X,
  Upload,
  FileUp,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

const AuthSidebar = () => {
  const navigate = useNavigate();

  const [showCreatePopup, setShowCreatePopup] = useState(false);
  const [showUploadPopup, setShowUploadPopup] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const fileInputRef = useRef(null);

  const navItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "My Resumes",
      path: "/resumes",
      icon: FileText,
    },
    // {
    //   name: "Find Jobs",
    //   path: "/find-jobs",
    //   icon: Search,
    // },
    {
      name: "AI Analyzer",
      path: "/ai-analyzer",
      icon: Sparkles,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
    },
  ];

  const handleSignOut = async () => {
    try {
      setIsSigningOut(true);

      await authClient.signOut();

      window.location.replace("/");
    } catch (error) {
      setIsSigningOut(false);
      console.error("Sign out failed:", error);
    }
  };

  const handleChooseTemplate = () => {
    setShowCreatePopup(false);
    navigate("/templates");
  };

  const handleUploadExisting = () => {
    setShowCreatePopup(false);
    setShowUploadPopup(true);
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setSelectedFile(file);
  };

  const handleUpload = () => {
    if (!selectedFile) return;

    // Backend upload logic can be added here later.
    console.log("Selected file:", selectedFile);

    setShowUploadPopup(false);
    setSelectedFile(null);
  };

  const closeUploadPopup = () => {
    setShowUploadPopup(false);
    setSelectedFile(null);
  };

  return (
    <>
      <aside className="fixed left-0 top-0 z-40 hidden h-screen flex-col border-r border-gray-200 bg-white md:flex md:w-18 lg:w-64">
        {/* Logo */}
        <div className="flex h-16 items-center justify-center lg:justify-start lg:px-5">
          {/* Tablet */}
          <span className="text-xl font-bold lg:hidden">R</span>

          {/* Desktop */}
          <h1 className="hidden text-xl font-bold lg:block">
            Role<span className="text-blue-600">Fit</span>
          </h1>
        </div>

        {/* Create Resume */}
        <div className="px-2 pt-4 lg:px-4">
          <button
            title="Create New Resume"
            onClick={() => setShowCreatePopup(true)}
            className="cursor-pointer flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            <Plus size={18} />

            <span className="hidden lg:inline">Create New Resume</span>
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-6 flex-1 px-2 lg:px-3">
          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  title={item.name}
                  className={({
                    isActive,
                  }) => `flex items-center justify-center gap-3 rounded-lg px-3 py-2.5 text-sm transition lg:justify-start
                    ${
                      isActive
                        ? "bg-blue-50 font-medium text-blue-600"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }
                  `}
                >
                  <Icon size={18} />

                  <span className="hidden lg:inline">{item.name}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 p-2 lg:p-3">
          {/* Profile */}
          <NavLink
            to="/profile"
            title="Profile"
            className={({
              isActive,
            }) => `flex items-center justify-center gap-3 rounded-lg px-3 py-2.5 text-sm transition lg:justify-start
              ${
                isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50"
              }
            `}
          >
            <User size={18} />

            <span className="hidden lg:inline">Profile</span>
          </NavLink>

          {/* Sign Out */}
          <button
            title="Sign Out"
            onClick={handleSignOut}
            disabled={isSigningOut}
            className="cursor-pointer mt-1 flex w-full items-center justify-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-600 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-60 lg:justify-start"
          >
            {isSigningOut ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                <span className="hidden lg:inline">Signing out...</span>
              </>
            ) : (
              <>
                <LogOut size={18} />
                <span className="hidden lg:inline">Sign Out</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* ============================= */}
      {/* Create Resume Popup */}
      {/* ============================= */}

      <AnimatePresence>
        {showCreatePopup && (
          <motion.div
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/30 px-4 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={() => setShowCreatePopup(false)}
          >
            <motion.div
              className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl"
              initial={{
                opacity: 0,
                scale: 0.92,
                y: 15,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.92,
                y: 15,
              }}
              transition={{
                duration: 0.2,
                ease: "easeOut",
              }}
              onMouseDown={(event) => event.stopPropagation()}
            >
              {/* Header */}
              <div className="mb-5 flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    Create New Resume
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Choose how you want to create your resume.
                  </p>
                </div>

                <button
                  onClick={() => setShowCreatePopup(false)}
                  className="cursor-pointer rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {/* Choose Template */}
                <NavigationLink
                  to="/templates"
                  className="group flex w-full cursor-pointer items-center gap-4 rounded-xl border border-gray-200 p-4 text-left transition-all duration-200 hover:border-blue-200 hover:bg-blue-50/60"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition group-hover:scale-105">
                    <FileText size={21} />
                  </div>

                  <div className="flex-1">
                    <p className="font-medium text-gray-900">
                      Choose a Template
                    </p>

                    <p className="mt-0.5 text-sm text-gray-500">
                      Start with one of our resume templates.
                    </p>
                  </div>

                  <span className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-blue-600">
                    →
                  </span>
                </NavigationLink>

                {/* Upload Existing Resume */}
                <button
                  onClick={handleUploadExisting}
                  className="group flex w-full cursor-pointer items-center gap-4 rounded-xl border border-gray-200 p-4 text-left transition-all duration-200 hover:border-purple-200 hover:bg-purple-50/60"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600 transition group-hover:scale-105">
                    <Upload size={21} />
                  </div>

                  <div className="flex-1">
                    <p className="font-medium text-gray-900">
                      Upload Existing Resume
                    </p>

                    <p className="mt-0.5 text-sm text-gray-500">
                      Upload your current resume and continue editing.
                    </p>
                  </div>

                  <span className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-purple-600">
                    →
                  </span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============================= */}
      {/* Upload Resume Popup */}
      {/* ============================= */}

      <AnimatePresence>
        {showUploadPopup && (
          <motion.div
            className="fixed inset-0 z-60 flex items-center justify-center bg-black/30 px-4 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={closeUploadPopup}
          >
            <motion.div
              className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl"
              initial={{
                opacity: 0,
                scale: 0.92,
                y: 15,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.92,
                y: 15,
              }}
              transition={{
                duration: 0.2,
                ease: "easeOut",
              }}
              onMouseDown={(event) => event.stopPropagation()}
            >
              {/* Header */}
              <div className="mb-5 flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    Upload Resume
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Upload your existing resume to continue.
                  </p>
                </div>

                <button
                  onClick={closeUploadPopup}
                  className="cursor-pointer rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Upload Area */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 px-6 py-8 transition hover:border-blue-400 hover:bg-blue-50/40"
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <FileUp size={22} />
                </div>

                {selectedFile ? (
                  <>
                    <p className="max-w-full truncate text-sm font-medium text-gray-900">
                      {selectedFile.name}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Click to choose another file
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-sm font-medium text-gray-900">
                      Click to upload your resume
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      PDF, DOC or DOCX
                    </p>
                  </>
                )}
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="hidden"
              />

              {/* Buttons */}
              <div className="mt-5 flex gap-3">
                <button
                  type="button"
                  onClick={closeUploadPopup}
                  className="cursor-pointer flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleUpload}
                  disabled={!selectedFile}
                  className="cursor-pointer flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Upload Resume
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AuthSidebar;
