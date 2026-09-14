import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import {
  LayoutDashboard,
  FileText,
  Search,
  Sparkles,
  Menu,
  Palette,
  User,
  Settings,
  LogOut,
  X,
  ChevronRight,
} from "lucide-react";

const MobileBottomNav = () => {
  const [showMore, setShowMore] = useState(false);

  const navItems = [
    {
      name: "Home",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Resumes",
      path: "/resumes",
      icon: FileText,
    },
    {
      name: "Jobs",
      path: "/find-jobs",
      icon: Search,
    },
    {
      name: "AI",
      path: "/ai-analyzer",
      icon: Sparkles,
    },
  ];

  const moreItems = [
    {
      name: "Templates",
      description: "Choose your resume design",
      path: "/templates",
      icon: Palette,
    },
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

  return (
    <>
      {/* ================= MORE SHEET ================= */}

      <AnimatePresence>
        {showMore && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[3px] md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setShowMore(false)}
            />

            {/* Bottom Sheet */}
            <motion.div
              className="
                fixed
                bottom-0
                left-0
                right-0
                z-50
                overflow-hidden
                rounded-t-[28px]
                border-t
                border-gray-200
                bg-white
                shadow-[0_-15px_50px_rgba(0,0,0,0.15)]
                md:hidden
              "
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
                  onClick={() => setShowMore(false)}
                  className="
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-full
                    bg-gray-100
                    text-gray-500
                    transition
                    hover:bg-gray-200
                    hover:text-gray-900
                    active:scale-90
                  "
                >
                  <X size={18} />
                </button>
              </div>

              {/* Menu Items */}
              <div className="space-y-2 px-4">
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
                        delay: 0.08 + index * 0.06,
                        duration: 0.25,
                      }}
                    >
                      <NavLink
                        to={item.path}
                        onClick={() => setShowMore(false)}
                        className="
                          group
                          flex
                          items-center
                          gap-3
                          rounded-2xl
                          border
                          border-gray-100
                          bg-gray-50/70
                          p-3
                          transition
                          duration-200
                          hover:border-blue-100
                          hover:bg-blue-50/60
                          active:scale-[0.98]
                        "
                      >
                        {/* Icon */}
                        <div
                          className="
                            flex
                            h-11
                            w-11
                            shrink-0
                            items-center
                            justify-center
                            rounded-xl
                            bg-white
                            text-gray-600
                            shadow-sm
                            ring-1
                            ring-gray-100
                            transition
                            group-hover:text-blue-600
                          "
                        >
                          <Icon size={20} />
                        </div>

                        {/* Text */}
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-gray-900">
                            {item.name}
                          </p>

                          <p className="mt-0.5 truncate text-xs text-gray-500">
                            {item.description}
                          </p>
                        </div>

                        {/* Arrow */}
                        <ChevronRight
                          size={18}
                          className="
                            text-gray-400
                            transition
                            group-hover:translate-x-0.5
                            group-hover:text-blue-600
                          "
                        />
                      </NavLink>
                    </motion.div>
                  );
                })}

                {/* Sign Out */}
                <motion.button
                  initial={{
                    y: 15,
                    opacity: 0,
                  }}
                  animate={{
                    y: 0,
                    opacity: 1,
                  }}
                  transition={{
                    delay: 0.26,
                    duration: 0.25,
                  }}
                  className="
                    group
                    flex
                    w-full
                    items-center
                    gap-3
                    rounded-2xl
                    border
                    border-transparent
                    p-3
                    text-left
                    transition
                    hover:border-red-100
                    hover:bg-red-50
                    active:scale-[0.98]
                  "
                >
                  <div
                    className="
                      flex
                      h-11
                      w-11
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                      bg-red-50
                      text-red-500
                      transition
                      group-hover:bg-red-100
                    "
                  >
                    <LogOut size={20} />
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-medium text-red-600">
                      Sign Out
                    </p>

                    <p className="mt-0.5 text-xs text-gray-500">
                      Sign out of your account
                    </p>
                  </div>

                  <ChevronRight
                    size={18}
                    className="text-red-300"
                  />
                </motion.button>
              </div>

              {/* Bottom Safe Area */}
              <div className="h-5" />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ================= BOTTOM NAV ================= */}

      <nav
        className="
          fixed
          bottom-0
          left-0
          right-0
          z-30
          flex
          h-17
          items-center
          justify-around
          border-t
          border-gray-200/80
          bg-white/95
          px-2
          shadow-[0_-5px_20px_rgba(0,0,0,0.05)]
          backdrop-blur-md
          md:hidden
        "
      >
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