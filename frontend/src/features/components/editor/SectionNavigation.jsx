import React, { useRef } from "react";

const SectionNavigation = ({
  activeSection,
  onSectionChange,
  sections = [],
  onReorderSections,
  onRemoveSection,
}) => {
  const draggedSection = useRef(null);

  // Start dragging a section
  const handleDragStart = (event, section) => {
    draggedSection.current = section;

    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", section);
  };

  // Allow dropping
  const handleDragOver = (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  };

  // Reorder sections after dropping
  const handleDrop = (event, targetSection) => {
    event.preventDefault();

    const sourceSection =
      draggedSection.current || event.dataTransfer.getData("text/plain");

    if (!sourceSection || sourceSection === targetSection) {
      draggedSection.current = null;
      return;
    }

    const updatedSections = [...sections];

    const sourceIndex = updatedSections.indexOf(sourceSection);
    const targetIndex = updatedSections.indexOf(targetSection);

    if (sourceIndex === -1 || targetIndex === -1) {
      draggedSection.current = null;
      return;
    }

    // Remove dragged section from its old position
    const [movedSection] = updatedSections.splice(sourceIndex, 1);

    // Insert at the target position
    updatedSections.splice(targetIndex, 0, movedSection);

    // Update parent state
    onReorderSections?.(updatedSections);

    draggedSection.current = null;
  };

  // Reset drag state
  const handleDragEnd = () => {
    draggedSection.current = null;
  };

  // Remove section
  const handleRemove = (event, section) => {
    event.preventDefault();
    event.stopPropagation();

    onRemoveSection?.(section);
  };

  return (
    <div className="w-full">
      {/* Navigation Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-800">Resume Sections</h3>

        <span className="text-xs text-gray-500">
          {sections.length} sections
        </span>
      </div>

      {/* Empty State */}
      {sections.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 p-5 text-center">
          <p className="text-sm text-gray-500">No sections available.</p>

          <p className="text-xs text-gray-400 mt-1">
            Add a section to continue building your resume.
          </p>
        </div>
      ) : (
        /* Section List */
        <div className="flex flex-wrap gap-2">
          {sections.map((section, index) => {
            const isActive = activeSection === section;

            return (
              <div
                key={section}
                draggable
                onDragStart={(event) => handleDragStart(event, section)}
                onDragOver={handleDragOver}
                onDrop={(event) => handleDrop(event, section)}
                onDragEnd={handleDragEnd}
                className={`group flex items-center gap-1 rounded-lg border transition-all cursor-grab active:cursor-grabbing ${
                  isActive
                    ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                    : "bg-white border-gray-200 text-gray-700 hover:border-blue-300 hover:bg-blue-50"
                }`}
              >
                {/* Drag Handle and Section Number */}
                <span
                  className={`pl-2 text-xs select-none ${
                    isActive ? "text-blue-100" : "text-gray-400"
                  }`}
                  title="Drag to reorder"
                >
                  ⠿ {index + 1}.
                </span>

                {/* Section Selection */}
                <button
                  type="button"
                  draggable={false}
                  onClick={() => onSectionChange(section)}
                  className="py-2 text-sm font-medium text-left outline-none"
                >
                  {section}
                </button>

                {/* Remove Section */}
                <button
                  type="button"
                  draggable={false}
                  onClick={(event) => handleRemove(event, section)}
                  title={`Remove ${section}`}
                  aria-label={`Remove ${section}`}
                  className={`mr-1 flex h-6 w-6 items-center justify-center rounded-full text-sm transition ${
                    isActive
                      ? "text-blue-100 hover:bg-blue-500 hover:text-white"
                      : "text-gray-400 hover:bg-red-100 hover:text-red-600"
                  }`}
                >
                  &times;
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Helper Text */}
      {sections.length > 1 && (
        <p className="mt-2 text-xs text-gray-400">
          Drag and drop sections to change their order.
        </p>
      )}
    </div>
  );
};

export default SectionNavigation;
