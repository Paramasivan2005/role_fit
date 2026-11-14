import React from "react";

const EducationPreview = ({ education }) => {
  return (
    <section className="mb-6">
      <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-1 mb-3">
        Education
      </h2>

      {education?.filter((item) =>
        Object.entries(item)
          .filter(([key]) => key !== "id")
          .some(([, value]) => value.trim() !== "")
      ).map((item) => (
        <div key={item.id} className="mb-4">
          {item.degree && (
            <h3 className="text-sm font-semibold text-gray-800">
              {item.degree}
            </h3>
          )}

          {item.institution && (
            <p className="text-sm text-gray-700">
              {item.institution}
            </p>
          )}

          <div className="flex flex-wrap gap-x-3 text-xs text-gray-600 mt-1">
            {item.location && <span>{item.location}</span>}

            {(item.startYear || item.endYear) && (
              <span>
                {item.startYear} - {item.endYear}
              </span>
            )}

            {item.grade && <span>{item.grade}</span>}
          </div>
        </div>
      ))}

      {!education?.some((item) =>
        Object.entries(item)
          .filter(([key]) => key !== "id")
          .some(([, value]) => value.trim() !== "")
      ) && (
        <p className="text-sm text-gray-500">
          Your education details will appear here.
        </p>
      )}
    </section>
  );
};

export default EducationPreview;
