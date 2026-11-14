import React from "react";

const SummaryPreview = ({ summary }) => {
  return (
    <section className="mb-6">
      <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-1 mb-3">
        Professional Summary
      </h2>

      <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
        {summary || "Your professional summary will appear here."}
      </p>
    </section>
  );
};

export default SummaryPreview;
