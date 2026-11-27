import React from "react";

const TemplateOneProjects = ({ projects = [] }) => {
  const validProjects = projects.filter(
    (project) =>
      project.projectName || project.description || project.technologies,
  );

  if (validProjects.length === 0) return null;

  return (
    <section className="resume-section">
      <h2>Projects</h2>

      {validProjects.map((project, index) => (
        <div className="resume-item" key={project.id || index}>
          <h3>{project.projectName}</h3>

          {project.technologies && (
            <p>
              <strong>Technologies:</strong> {project.technologies}
            </p>
          )}

          {project.description && (
            <ul className="list-disc pl-5 mt-2 space-y-1">
              {project.description
                .split(/\r?\n/)
                .map((line) => line.trim())
                .filter(Boolean)
                .map((line, index) => (
                  <li key={index}>{line}</li>
                ))}
            </ul>
          )}

          {(project.githubUrl || project.liveDemoUrl) && (
            <p>
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              )}

              {project.githubUrl && project.liveDemoUrl && " | "}

              {project.liveDemoUrl && (
                <a href={project.liveDemoUrl} target="_blank" rel="noreferrer">
                  Live Demo
                </a>
              )}
            </p>
          )}
        </div>
      ))}
    </section>
  );
};

export default TemplateOneProjects;
