import React from "react";

const EditorToolbar = () => {
  return (
    <div className="flex items-center justify-between bg-white border border-gray-200 rounded-lg px-4 py-3">
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="px-3 py-2 text-sm text-gray-600 rounded-md hover:bg-gray-100"
        >
          Undo
        </button>

        <button
          type="button"
          className="px-3 py-2 text-sm text-gray-600 rounded-md hover:bg-gray-100"
        >
          Redo
        </button>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="w-8 h-8 rounded-md text-gray-600 hover:bg-gray-100"
        >
          −
        </button>

        <span className="text-sm font-medium text-gray-700">
          100%
        </span>

        <button
          type="button"
          className="w-8 h-8 rounded-md text-gray-600 hover:bg-gray-100"
        >
          +
        </button>
      </div>
    </div>
  );
};

export default EditorToolbar;
