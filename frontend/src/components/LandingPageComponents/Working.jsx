import React from "react";
import { FaRegFileAlt } from "react-icons/fa";
import { MdContentPaste } from "react-icons/md";
import { TbAnalyzeFilled } from "react-icons/tb";
import { MdDownloadForOffline } from "react-icons/md";

const Working = () => {
  return (
    <div className="my-20">
      {/* title */}
      <div>
        <h1 className="outfit text-4xl md:text-5xl text-center ">
          How It Works
        </h1>
        <p className="montserrat text-slate-600 text-center mt-2">
          From blank page to perfectly tailored application in four simple
          steps.
        </p>
      </div>
      {/* cards */}
      <div className="my-10 w-9/10 mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1 */}
        <div className="shadow-xl hover:drop-shadow-2xl duration-500 hover:scale-105 p-5 min-h-54 bg-slate-100 rounded-xl text-center flex flex-col items-center justify-center">
          <div className="w-fit bg-blue-500/20 p-3 rounded-full">
            <FaRegFileAlt className="w-5 h-5 text-blue-600" />
          </div>

          <p className="text-blue-600 font-semibold mt-2">Step 1</p>

          <h1 className="outfit text-black mt-2 text-xl">Create Base Resume</h1>

          <p className="mt-2 outfit text-slate-600">
            Input your core education, skills, and professional experience
          </p>
        </div>

        {/* Card 2 */}
        <div className="shadow-xl hover:drop-shadow-2xl duration-500 hover:scale-105 p-5 min-h-54 bg-slate-100 rounded-xl text-center flex flex-col items-center justify-center">
          <div className="w-fit bg-blue-500/20 p-3 rounded-full">
            <MdContentPaste className="w-5 h-5 text-blue-600" />
          </div>

          <p className="text-blue-600 font-semibold mt-2">Step 2</p>

          <h1 className="outfit text-black mt-2 text-xl">Paste Job Details</h1>

          <p className="mt-2 outfit text-slate-600">
            Drop in the description from NavigationLinkedIn, Indeed or directly
            from the employer
          </p>
        </div>

        {/* Card 3 */}
        <div className="shadow-xl hover:drop-shadow-2xl duration-500 hover:scale-105 p-5 min-h-54 bg-slate-100 rounded-xl text-center flex flex-col items-center justify-center">
          <div className="w-fit bg-blue-500/20 p-3 rounded-full">
            <TbAnalyzeFilled className="w-5 h-5 text-blue-600" />
          </div>

          <p className="text-blue-600 font-semibold mt-2">Step 3</p>

          <h1 className="outfit text-black mt-2 text-xl">AI Tailors Resume</h1>

          <p className="mt-2 outfit text-slate-600">
            AI analyzes the job description and matches your resume to the role
          </p>
        </div>

        {/* Card 4 */}
        <div className="shadow-xl hover:drop-shadow-2xl duration-500 hover:scale-105 p-5 min-h-54 bg-slate-100 rounded-xl text-center flex flex-col items-center justify-center">
          <div className="w-fit bg-blue-500/20 p-3 rounded-full">
            <MdDownloadForOffline className="w-5 h-5 text-blue-600" />
          </div>

          <p className="text-blue-600 font-semibold mt-2">Step 4</p>

          <h1 className="outfit text-black mt-2 text-xl">Download & Apply</h1>

          <p className="mt-2 outfit text-slate-600">
            Get your ATS-friendly resume ready to submit with confidence
          </p>
        </div>
      </div>
    </div>
  );
};

export default Working;
