import React, { useRef, useState } from "react";

import { NavLink } from "react-router-dom";

import { AnimatePresence, motion } from "framer-motion";

import {
  LayoutDashboard,
  Search,
  Sparkles,
  Menu,
  Palette,
  User,
  Settings,
  LogOut,
  X,
  Plus,
  Upload,
  FileUp,
} from "lucide-react";

const MobileBottomNav = () => {
  const [showMore, setShowMore] = useState(false);

  // Create Resume Popup
  const [showCreatePopup, setShowCreatePopup] = useState(false);

  // Upload Resume Popup
  const [showUploadPopup, setShowUploadPopup] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const fileInputRef = useRef(null);

  const navItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Create",
      path: "/templates",
      icon: Plus,
    },
    // {
    //   name: "Jobs",
    //   path: "/find-jobs",
    //   icon: Search,
    // },
    {
      name: "AI",
      path: "/ai-analyzer",
      icon: Sparkles,
    },
  ];

  const moreItems = [
    {
      name: "Profile",
      description: "Manage your account",
      path: "/profile",
      icon: User,
    },
    {
      name: "Settings",
      description: "Customize your experience",
      path: "/settings",
      icon: Settings,
    },
  ];

  // ================================
  // CREATE RESUME
  // ================================

  const handleCreateResume = () => {
    setShowMore(false);
    setShowCreatePopup(true);
  };

  // ================================
  // UPLOAD EXISTING RESUME
  // ================================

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
      {/* ================================= */}
      {/* CREATE RESUME POPUP */}
      {/* ================================= */}

      <AnimatePresence>
        {showCreatePopup && (
          <motion.div
            className="fixed inset-0 z-9999 flex items-center justify-center bg-black/30 px-4 backdrop-blur-[2px]"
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
                  type="button"
                  onClick={() => setShowCreatePopup(false)}
                  className="cursor-pointer rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Options */}

              <div className="space-y-3">
                {/* Create Resume */}

                <NavLink
                  to="/templates"
                  onClick={() => setShowCreatePopup(false)}
                  className="group flex w-full cursor-pointer items-center gap-4 rounded-xl border border-gray-200 p-4 text-left transition-all duration-200 hover:border-blue-200 hover:bg-blue-50/60"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition group-hover:scale-105">
                    <Palette size={21} />
                  </div>

                  <div className="flex-1">
                    <p className="font-medium text-gray-900">
                      Create Resume
                    </p>

                    <p className="mt-0.5 text-sm text-gray-500">
                      Start with one of our resume templates.
                    </p>
                  </div>

                  <span className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-blue-600">
                    →
                  </span>
                </NavLink>

                {/* Upload Existing Resume */}

                <button
                  type="button"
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

      {/* ================================= */}
      {/* UPLOAD RESUME POPUP */}
      {/* ================================= */}

      <AnimatePresence>
        {showUploadPopup && (
          <motion.div
            className="fixed inset-0 z-10000 flex items-center justify-center bg-black/30 px-4 backdrop-blur-[2px]"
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
                  type="button"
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
                className="flex w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 px-6 py-8 transition hover:border-blue-400 hover:bg-blue-50/40"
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
                  className="flex-1 cursor-pointer rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleUpload}
                  disabled={!selectedFile}
                  className="flex-1 cursor-pointer rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Upload Resume
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================================= */}
      {/* MORE SHEET */}
      {/* ================================= */}

      <AnimatePresence>
        {showMore && (
          <>
            {/* Backdrop */}

            <motion.div
              className="fixed inset-0 z-9998 bg-black/30 backdrop-blur-[3px] md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setShowMore(false)}
            />

            {/* Bottom Sheet */}

            <motion.div
              className="fixed bottom-0 left-0 right-0 z-9999 overflow-hidden rounded-t-[28px] border-t border-gray-200 bg-white shadow-[0_-15px_50px_rgba(0,0,0,0.15)] md:hidden"
              initial={{
                y: "100%",
                opacity: 0.8,
              }}
              animate={{
                y: 0,
                opacity: 1,
              }}
              exit={{
                y: "100%",
                opacity: 0.8,
              }}
              transition={{
                type: "spring",
                stiffness: 380,
                damping: 32,
              }}
            >
              {/* Drag Indicator */}

              <div className="flex justify-center pt-3">
                <div className="h-1.5 w-12 rounded-full bg-gray-200" />
              </div>

              {/* Header */}

              <div className="flex items-center justify-between px-5 pb-4 pt-4">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    More
                  </h2>

                  <p className="mt-0.5 text-xs text-gray-500">
                    Manage your RoleFit account
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowMore(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition hover:bg-gray-200 hover:text-gray-900 active:scale-90"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Menu Items */}

              <div className="space-y-2 px-4">
                {/* Create Resume */}

                <motion.button
                  type="button"
                  onClick={handleCreateResume}
                  initial={{
                    y: 15,
                    opacity: 0,
                  }}
                  animate={{
                    y: 0,
                    opacity: 1,
                  }}
                  transition={{
                    delay: 0.08,
                    duration: 0.25,
                  }}
                  className="group flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50/70 p-3 text-left transition duration-200 hover:border-blue-100 hover:bg-blue-50/60 active:scale-[0.98]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-gray-600 shadow-sm ring-1 ring-gray-100 transition group-hover:text-blue-600">
                    <Plus size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      Create Resume
                    </p>

                    <p className="mt-0.5 truncate text-xs text-gray-500">
                      Create a new resume
                    </p>
                  </div>

                  <span className="text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-blue-600">
                    →
                  </span>
                </motion.button>

                {/* Profile + Settings */}

                {moreItems.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.path}
                      initial={{
                        y: 15,
                        opacity: 0,
                      }}
                      animate={{
                        y: 0,
                        opacity: 1,
                      }}
                      transition={{
                        delay: 0.14 + index * 0.06,
                        duration: 0.25,
                      }}
                    >
                      <NavLink
                        to={item.path}
                        onClick={() => setShowMore(false)}
                        className="group flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50/70 p-3 transition duration-200 hover:border-blue-100 hover:bg-blue-50/60 active:scale-[0.98]"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-gray-600 shadow-sm ring-1 ring-gray-100 transition group-hover:text-blue-600">
                          <Icon size={20} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-gray-900">
                            {item.name}
                          </p>

                          <p className="mt-0.5 truncate text-xs text-gray-500">
                            {item.description}
                          </p>
                        </div>

                        <motion.div
                          whileHover={{ x: 2 }}
                          className="text-gray-400 group-hover:text-blue-600"
                        >
                          →
                        </motion.div>
                      </NavLink>
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom Safe Area */}

              <div className="h-5" />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ================================= */}
      {/* BOTTOM NAV */}
      {/* ================================= */}

      <nav className="fixed bottom-0 left-0 right-0 z-30 flex h-17 items-center justify-around border-t border-gray-200/80 bg-white/95 px-2 shadow-[0_-5px_20px_rgba(0,0,0,0.05)] backdrop-blur-md md:hidden">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                relative
                flex
                min-w-14.5
                flex-col
                items-center
                justify-center
                gap-1
                rounded-xl
                px-3
                py-1.5
                text-[11px]
                transition
                duration-200
                ${
                  isActive
                    ? "font-semibold text-blue-600"
                    : "text-gray-500 hover:text-gray-900"
                }
              `}
            >
              {({ isActive }) => (
                <>
                  {/* Active indicator */}

                  {isActive && (
                    <motion.div
                      layoutId="mobile-active-tab"
                      className="
                        absolute
                        -top-0.5
                        h-1
                        w-5
                        rounded-full
                        bg-blue-600
                      "
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30,
                      }}
                    />
                  )}

                  <Icon
                    size={20}
                    strokeWidth={isActive ? 2.5 : 2}
                  />

                  <span>{item.name}</span>
                </>
              )}
            </NavLink>
          );
        })}

        {/* More Button */}

        <button
          type="button"
          onClick={() => setShowMore(true)}
          className={`
            relative
            flex
            min-w-14.5
            flex-col
            items-center
            justify-center
            gap-1
            rounded-xl
            px-3
            py-1.5
            text-[11px]
            transition
            duration-200
            ${
              showMore
                ? "font-semibold text-blue-600"
                : "text-gray-500 hover:text-gray-900"
            }
          `}
        >
          {showMore && (
            <motion.div
              layoutId="mobile-active-tab"
              className="
                absolute
                -top-0.5
                h-1
                w-5
                rounded-full
                bg-blue-600
              "
            />
          )}

          <motion.div
            animate={{
              rotate: showMore ? 90 : 0,
            }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 20,
            }}
          >
            <Menu size={20} />
          </motion.div>

          <span>More</span>
        </button>
      </nav>
    </>
  );
};

export default MobileBottomNav;