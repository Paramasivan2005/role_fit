import React from "react";

const DynamicSectionForm = ({
  sectionTitle = "Custom Section",
  sectionData = {},
  onFieldChange,
}) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-gray-800">
          {sectionTitle}
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          Add relevant information to this section of your resume.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Title
        </label>

        <input
          type="text"
          value={sectionData.title || ""}
          onChange={(e) => onFieldChange("title", e.target.value)}
          placeholder="Enter a title"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description
        </label>

        <textarea
          rows={5}
          value={sectionData.description || ""}
          onChange={(e) => onFieldChange("description", e.target.value)}
          placeholder="Enter the details for this section..."
          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />
      </div>
    </div>
  );
};

export default DynamicSectionForm;
