import React from "react";

const TemplateOneEducation = ({ education = [] }) => {
  const validEducation = education.filter(
    (item) => item.degree || item.institution || item.grade,
  );

  if (validEducation.length === 0) return null;

  return (
    <section className="resume-section">
      <h2>Education</h2>

      {validEducation.map((item, index) => (
        <div className="resume-item" key={item.id || index}>
          <h3>{item.degree}</h3>

          {item.institution && (
            <p>
              <strong>{item.institution}</strong>
              {item.location && ` | ${item.location}`}
            </p>
          )}

          {(item.startYear || item.endYear) && (
            <p>
              {item.startYear || ""}
              {item.startYear && item.endYear && " - "}
              {item.endYear || ""}
            </p>
          )}

          {item.grade && <p>Grade: {item.grade}</p>}
        </div>
      ))}
    </section>
  );
};

export default TemplateOneEducation;
