import React from "react";
import {
  FaMagic,
  FaSearch,
  FaExclamationCircle,
  FaFileAlt,
  FaDownload,
} from "react-icons/fa";

const Features = () => {
  return (
    <section className="w-9/10 mx-auto my-20">

      {/* Heading */}
      <div className="mb-10">
        <h2 className="outfit text-4xl text-black/90">
          Everything you need to land the interview
        </h2>

        <p className="montserrat text-sm text-slate-600 mt-2">
          Powerful features designed to bypass automated filters and impress
          human recruiters.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-[145px_145px_180px] gap-4">

        {/* Large Card */}
        <div
          className="
            lg:col-span-2
            lg:row-span-2
            min-h-[300px]
            rounded-xl
            border border-slate-200
            bg-white
            p-5
            relative
            overflow-hidden
            hover:shadow-xl
            transition-all
            duration-300
          "
        >
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <FaMagic className="text-blue-600" />
          </div>

          <h3 className="outfit text-lg font-semibold text-black/90 mt-4">
            Intelligent Resume Builder
          </h3>

          <p className="montserrat text-xs text-slate-600 max-w-md mt-2 leading-relaxed">
            Our context-aware editor doesn't just format text; it understands
            your career trajectory and suggests impactful phrasing based on
            industry standards.
          </p>

          {/* Resume Preview */}
          <div className="absolute bottom-0 right-0 w-[65%] h-[45%] bg-blue-50 rounded-tl-xl p-3">
            <div className="bg-white rounded-md h-full p-3 shadow-sm">
              <div className="h-2 w-3/4 bg-blue-100 rounded mb-2" />
              <div className="h-2 w-1/2 bg-blue-50 rounded mb-4" />

              <div className="flex gap-2">
                <span className="text-[7px] bg-blue-100 text-blue-600 px-2 py-1 rounded">
                  Suggested
                </span>

                <span className="w-14 h-4 bg-blue-50 rounded" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Card 1 */}
        <div
          className="
            lg:col-start-3
            lg:row-start-1
            min-h-[145px]
            rounded-xl
            border border-slate-200
            bg-white
            p-5
            hover:shadow-xl
            transition-all
            duration-300
          "
        >
          <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center">
            <FaSearch className="text-blue-600 text-sm" />
          </div>

          <h3 className="outfit text-base font-semibold mt-4">
            JD Analyzer
          </h3>

          <p className="montserrat text-xs text-slate-600 mt-1 leading-relaxed">
            Extract hard skills, soft skills, and required experience levels
            instantly.
          </p>
        </div>

        {/* Right Card 2 */}
        <div
          className="
            lg:col-start-3
            lg:row-start-2
            min-h-[145px]
            rounded-xl
            border border-slate-200
            bg-white
            p-5
            hover:shadow-xl
            transition-all
            duration-300
          "
        >
          <div className="w-9 h-9 bg-red-100 rounded-lg flex items-center justify-center">
            <FaExclamationCircle className="text-red-500 text-sm" />
          </div>

          <h3 className="outfit text-base font-semibold mt-4">
            Skill Gap Detection
          </h3>

          <p className="montserrat text-xs text-slate-600 mt-1 leading-relaxed">
            Know exactly what you're missing before you submit your application.
          </p>
        </div>

        {/* Bottom Card 1 */}
        <div
          className="
            lg:col-start-1
            lg:row-start-3
            min-h-[180px]
            rounded-xl
            border border-slate-200
            bg-white
            p-5
            hover:shadow-xl
            transition-all
            duration-300
          "
        >
          <div className="w-9 h-9 bg-purple-100 rounded-lg flex items-center justify-center">
            <FaFileAlt className="text-purple-600 text-sm" />
          </div>

          <h3 className="outfit text-base font-semibold mt-4">
            ATS Optimization
          </h3>

          <p className="montserrat text-xs text-slate-600 mt-1 leading-relaxed">
            Formatting guaranteed to parse correctly in Workday, Greenhouse,
            and Lever.
          </p>
        </div>

        {/* Bottom Large Card */}
        <div
          className="
            lg:col-start-2
            lg:col-span-2
            lg:row-start-3
            min-h-[180px]
            rounded-xl
            border border-slate-200
            bg-white
            p-5
            relative
            overflow-hidden
            hover:shadow-xl
            transition-all
            duration-300
          "
        >
          <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center">
            <FaDownload className="text-blue-600 text-sm" />
          </div>

          <h3 className="outfit text-base font-semibold mt-4">
            Unlimited Versions & Exports
          </h3>

          <p className="montserrat text-xs text-slate-600 max-w-sm mt-1 leading-relaxed">
            Save a unique resume for every application. Export seamlessly to
            pristine PDF or editable DOCX formats.
          </p>

          {/* Decorative Documents */}
          <div className="absolute -right-5 bottom-[-40px] flex gap-3 opacity-40">
            <div className="w-16 h-28 border border-blue-200 rounded rotate-[12deg] bg-white" />

            <div className="w-16 h-28 border border-blue-200 rounded rotate-[18deg] bg-white" />

            <div className="w-16 h-28 border border-blue-200 rounded rotate-[25deg] bg-white" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Features;