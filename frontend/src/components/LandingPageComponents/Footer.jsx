import React from "react";
import NavigationLink from "../NavigationComponents/NavigationLink";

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
          <NavigationLink
            to={"privacy-policy"}
            className="montserrat text-xs md:text-sm text-slate-700 hover:text-blue-600 transition-colors"
          >
            Privacy Policy
          </NavigationLink>

          <NavigationLink
            to={"term-conditions"}
            className="montserrat text-xs md:text-sm text-slate-700 hover:text-blue-600 transition-colors"
          >
            Terms of Service
          </NavigationLink>

          <NavigationLink
            to={"cookie-policy"}
            className="montserrat text-xs md:text-sm text-slate-700 hover:text-blue-600 transition-colors"
          >
            Cookie Policy
          </NavigationLink>

          <NavigationLink
            to={"contact-us"}
            className="montserrat text-xs md:text-sm text-slate-700 hover:text-blue-600 transition-colors"
          >
            Contact Us
          </NavigationLink>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
