import React from "react";

const EducationForm = ({
  education,
  onEducationChange,
  onAddEducation,
  onRemoveEducation,
}) => {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-gray-800">Education</h3>
        <p className="text-sm text-gray-500">
          Add your academic qualifications.
        </p>
      </div>

      {education.map((item, index) => (
        <div
          key={item.id}
          className="border border-gray-200 rounded-xl p-5 space-y-4"
        >
          <div className="flex justify-between items-center">
            <h4 className="font-semibold text-gray-700">
              Education {index + 1}
            </h4>

            {education.length > 1 && (
              <button
                type="button"
                onClick={() => onRemoveEducation(index)}
                className="text-sm text-red-500 hover:text-red-700"
              >
                Remove
              </button>
            )}
          </div>

          {[
            ["degree", "Degree", "B.E. Computer Science"],
            ["institution", "Institution", "College / University name"],
            ["location", "Location", "City, State"],
            ["startYear", "Start Year", "2022"],
            ["endYear", "End Year", "2026"],
            ["grade", "Grade / CGPA", "8.5 CGPA"],
          ].map(([field, label, placeholder]) => (
            <div key={field}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {label}
              </label>

              <input
                type="text"
                value={item[field]}
                onChange={(e) =>
                  onEducationChange(index, field, e.target.value)
                }
                placeholder={placeholder}
                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ))}
        </div>
      ))}

      <button
        type="button"
        onClick={onAddEducation}
        className="px-4 py-2 border border-blue-500 text-blue-600 rounded-lg hover:bg-blue-50"
      >
        + Add Another Education
      </button>
    </div>
  );
};

export default EducationForm;
