import React from "react";

const availableSections = [
  "Personal Info",
  "Summary",
  "Skills",
  "Projects",
  "Education",
  "Work Experience",
  "Certifications",
  "Internships",
  "Achievements",
  "Languages",
  "Publications",
  "Volunteer Experience",
];

const AddSectionModal = ({
  isOpen,
  onClose,
  onAddSection,
  existingSections = [],
}) => {
  if (!isOpen) return null;

  // Hide sections that are already present in the editor
  const remainingSections = availableSections.filter(
    (section) => !existingSections.includes(section),
  );

  // Add section and close modal
  const handleAddSection = (section) => {
    onAddSection?.(section);
    onClose?.();
  };

  // Close modal when clicking outside
  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose?.();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={handleBackdropClick}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-section-title"
        className="bg-white w-full max-w-md rounded-xl shadow-xl p-6"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between mb-5">
          <h2
            id="add-section-title"
            className="text-lg font-semibold text-gray-800"
          >
            Add New Section
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-gray-500 hover:text-gray-800 text-xl cursor-pointer"
          >
            &times;
          </button>
        </div>

        <p className="text-sm text-gray-500 mb-4">
          Choose a section to add to your resume.
        </p>

        {/* Available Sections */}
        <div className="space-y-2 max-h-80 overflow-y-auto">
          {remainingSections.length > 0 ? (
            remainingSections.map((section) => (
              <button
                key={section}
                type="button"
                onClick={() => handleAddSection(section)}
                className="w-full flex items-center justify-between text-left px-4 py-3 border border-gray-200 rounded-lg text-sm text-gray-700 hover:border-blue-500 hover:bg-blue-50 transition"
              >
                <span>{section}</span>

                <span className="text-blue-600 font-medium text-lg">+</span>
              </button>
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-sm font-medium text-gray-700">
                All available sections have been added.
              </p>

              <p className="text-xs text-gray-400 mt-1">
                Remove an existing section if you want to add it again.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <button
          type="button"
          onClick={onClose}
          className="w-full mt-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-50 transition"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default AddSectionModal;
