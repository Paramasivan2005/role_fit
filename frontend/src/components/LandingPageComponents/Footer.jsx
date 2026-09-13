import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div
        className="
          w-9/10
          mx-auto
          min-h-20
          py-5
          flex
          flex-col
          items-center
          justify-center
          gap-4
          md:flex-row
          md:justify-between
          md:gap-6
        "
      >
        {/* Logo */}
        <div>
          <h2 className="outfit text-base font-semibold text-black/90">
            Role_Fit
          </h2>
        </div>

        {/* Copyright */}
        <p className="montserrat text-xs md:text-sm text-slate-600 text-center">
          © 2026 Role_fit. Intelligence for your career.
        </p>

        {/* Links */}
        <nav className="flex flex-wrap justify-center items-center gap-x-5 gap-y-2">
          <a
            href="#"
            className="montserrat text-xs md:text-sm text-slate-700 hover:text-blue-600 transition-colors"
          >
            Privacy Policy
          </a>

          <a
            href="#"
            className="montserrat text-xs md:text-sm text-slate-700 hover:text-blue-600 transition-colors"
          >
            Terms of Service
          </a>

          <a
            href="#"
            className="montserrat text-xs md:text-sm text-slate-700 hover:text-blue-600 transition-colors"
          >
            Cookie Policy
          </a>

          <a
            href="#"
            className="montserrat text-xs md:text-sm text-slate-700 hover:text-blue-600 transition-colors"
          >
            Contact Us
          </a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
