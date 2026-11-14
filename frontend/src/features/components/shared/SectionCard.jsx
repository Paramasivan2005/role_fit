import React from "react";

const SectionCard = ({ title, description, children }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-gray-800">
          {title}
        </h3>

        {description && (
          <p className="text-sm text-gray-500 mt-1">
            {description}
          </p>
        )}
      </div>

      <div>{children}</div>
    </div>
  );
};

export default SectionCard;
