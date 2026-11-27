import React from "react";

const EditorHeader = ({onDownload, isExporting}) => {
  return (
    <header className="flex items-center justify-between bg-white drop-shadow-2xl px-6 py-4">
      <div>
        <h1 className="text-xl font-bold text-gray-800">
          Resume Editor
        </h1>

        <p className="text-sm text-gray-500">
          Create and customize your professional resume
        </p>
      </div>

      <div className="flex items-center gap-3">
        {/* <button
          type="button"
          className="px-4 py-2 text-sm border rounded-lg hover:bg-gray-50"
        >
          Save Draft
        </button> */}

        <button
          type="button"
          onClick={onDownload}
          disabled={isExporting}
          className="cursor-pointer  px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          {isExporting ? "Generating PDF..." : "Download PDF"}
        </button>
      </div>
    </header>
  );
};

export default EditorHeader;
