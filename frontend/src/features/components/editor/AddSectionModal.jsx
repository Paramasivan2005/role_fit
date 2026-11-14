import React from "react";

const AddSectionModal = ({ isOpen, onClose, onAddSection }) => {
  const availableSections = [
    "Work Experience",
    "Internships",
    "Certifications",
    "Achievements",
    "Languages",
    "Publications",
    "Volunteer Experience",
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-gray-800">
            Add New Section
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 text-xl cursor-pointer"
          >
            &times;
          </button>
        </div>

        <p className="text-sm text-gray-500 mb-4">
          Choose a section to add to your resume.
        </p>

        <div className="space-y-2">
          {availableSections.map((section) => (
            <button
              key={section}
              type="button"
              onClick={() => onAddSection(section)}
              className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg text-sm text-gray-700 hover:border-blue-500 hover:bg-blue-50 transition"
            >
              + {section}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full mt-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-50"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default AddSectionModal;
