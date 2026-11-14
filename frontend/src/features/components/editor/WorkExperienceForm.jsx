
import React from "react";

const WorkExperienceForm = ({
  workExperience = [],
  onWorkExperienceChange,
  onAddWorkExperience,
  onRemoveWorkExperience,
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-800">
          Work Experience
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Add your previous or current professional experience.
        </p>
      </div>

      {workExperience.map((item, index) => (
        <div
          key={item.id}
          className="border border-gray-200 rounded-xl p-5 space-y-4"
        >
          <div className="flex justify-between items-center">
            <h4 className="font-medium text-gray-800">
              Experience {index + 1}
            </h4>

            <button
              type="button"
              onClick={() => onRemoveWorkExperience(index)}
              className="text-sm text-red-500 hover:text-red-700"
            >
              Remove
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Job Title
            </label>
            <input
              type="text"
              value={item.jobTitle}
              onChange={(e) =>
                onWorkExperienceChange(index, "jobTitle", e.target.value)
              }
              placeholder="e.g. Software Developer"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Company
            </label>
            <input
              type="text"
              value={item.company}
              onChange={(e) =>
                onWorkExperienceChange(index, "company", e.target.value)
              }
              placeholder="Company name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location
            </label>
            <input
              type="text"
              value={item.location}
              onChange={(e) =>
                onWorkExperienceChange(index, "location", e.target.value)
              }
              placeholder="e.g. Chennai, India"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <input
                type="month"
                value={item.startDate}
                onChange={(e) =>
                  onWorkExperienceChange(index, "startDate", e.target.value)
                }
                className="w-full border border-gray-300 rounded-lg px-3 py-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                End Date
              </label>
              <input
                type="month"
                value={item.endDate}
                onChange={(e) =>
                  onWorkExperienceChange(index, "endDate", e.target.value)
                }
                className="w-full border border-gray-300 rounded-lg px-3 py-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Responsibilities
            </label>
            <textarea
              rows={5}
              value={item.responsibilities}
              onChange={(e) =>
                onWorkExperienceChange(
                  index,
                  "responsibilities",
                  e.target.value
                )
              }
              placeholder="Describe your responsibilities and achievements..."
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm resize-none"
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={onAddWorkExperience}
        className="px-4 py-2 border border-blue-500 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-50"
      >
        + Add Work Experience
      </button>
    </div>
  );
};

export default WorkExperienceForm;
