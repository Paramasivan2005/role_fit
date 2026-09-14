import React from "react";
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  FileText,
  Search,
  Sparkles,
  Settings,
  User,
  LogOut,
  Plus,
} from "lucide-react";

const AuthSidebar = () => {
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
    {
      name: "Find Jobs",
      path: "/find-jobs",
      icon: Search,
    },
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

  return (
    <aside
      className="
        fixed
        left-0
        top-0
        z-40
        hidden
        h-screen
        flex-col
        border-r
        border-gray-200
        bg-white
        md:flex
        md:w-18
        lg:w-64
      "
    >
      {/* Logo */}
      <div
        className="
          flex
          h-16
          items-center
          justify-center
          lg:justify-start
          lg:px-5
        "
      >
        {/* Tablet */}
        <span className="text-xl font-bold lg:hidden">
          R
        </span>

        {/* Desktop */}
        <h1 className="hidden text-xl font-bold lg:block">
          Role<span className="text-blue-600">Fit</span>
        </h1>
      </div>

      {/* Create Resume */}
      <div className="px-2 pt-4 lg:px-4">
        <button
          title="Create New Resume"
          className="
            flex
            h-10
            w-full
            items-center
            justify-center
            gap-2
            rounded-lg
            bg-blue-600
            text-sm
            font-medium
            text-white
            transition
            hover:bg-blue-700
          "
        >
          <Plus size={18} />

          <span className="hidden lg:inline">
            Create New Resume
          </span>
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
                className={({ isActive }) => `
                  flex
                  items-center
                  justify-center
                  gap-3
                  rounded-lg
                  px-3
                  py-2.5
                  text-sm
                  transition
                  lg:justify-start

                  ${
                    isActive
                      ? "bg-blue-50 font-medium text-blue-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }
                `}
              >
                <Icon size={18} />

                <span className="hidden lg:inline">
                  {item.name}
                </span>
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
          className={({ isActive }) => `
            flex
            items-center
            justify-center
            gap-3
            rounded-lg
            px-3
            py-2.5
            text-sm
            transition
            lg:justify-start

            ${
              isActive
                ? "bg-blue-50 text-blue-600"
                : "text-gray-600 hover:bg-gray-50"
            }
          `}
        >
          <User size={18} />

          <span className="hidden lg:inline">
            Profile
          </span>
        </NavLink>

        {/* Sign Out */}
        <button
          title="Sign Out"
          className="
            mt-1
            flex
            w-full
            items-center
            justify-center
            gap-3
            rounded-lg
            px-3
            py-2.5
            text-sm
            text-gray-600
            transition
            hover:bg-red-50
            hover:text-red-600
            lg:justify-start
          "
        >
          <LogOut size={18} />

          <span className="hidden lg:inline">
            Sign Out
          </span>
        </button>
      </div>
    </aside>
  );
};

export default AuthSidebar;