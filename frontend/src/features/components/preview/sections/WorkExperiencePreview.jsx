import React from "react";

const WorkExperiencePreview = ({ workExperience = [] }) => {
  const filledExperiences = workExperience.filter(
    (item) =>
      item.jobTitle ||
      item.company ||
      item.location ||
      item.startDate ||
      item.endDate ||
      item.responsibilities
  );

  if (filledExperiences.length === 0) return null;

  return (
    <section className="mb-6">
      <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-1 mb-3">
        Work Experience
      </h2>

      <div className="space-y-4">
        {filledExperiences.map((item) => (
          <div key={item.id}>
            <div className="flex justify-between items-start gap-3">
              <div>
                {item.jobTitle && (
                  <h3 className="text-sm font-semibold text-gray-800">
                    {item.jobTitle}
                  </h3>
                )}

                {item.company && (
                  <p className="text-sm text-gray-700">
                    {item.company}
                    {item.location && ` | ${item.location}`}
                  </p>
                )}
              </div>

              {(item.startDate || item.endDate) && (
                <p className="text-xs text-gray-600 whitespace-nowrap">
                  {item.startDate} {item.startDate && item.endDate && " - "}
                  {item.endDate || (item.startDate ? "Present" : "")}
                </p>
              )}
            </div>

            {item.responsibilities && (
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line mt-2">
                {item.responsibilities}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkExperiencePreview;
