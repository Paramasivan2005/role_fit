import React from "react";

const ProjectsPreview = ({ projects }) => {
  return (
    <section className="mb-6">
      <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-1 mb-3">
        Projects
      </h2>

      {projects
        ?.filter((project) =>
          Object.entries(project)
            .filter(([key]) => key !== "id")
            .some(([, value]) => value.trim() !== ""),
        )
        .map((project) => (
          <div key={project.id} className="mb-4">
            {project.projectName && (
              <h3 className="text-sm font-semibold text-gray-800">
                {project.projectName}
              </h3>
            )}

            {project.technologies && (
              <p className="text-xs text-gray-600 mt-1">
                Technologies: {project.technologies}
              </p>
            )}

            {project.description && (
              <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-gray-700">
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
              <div className="flex gap-3 text-xs text-blue-600 mt-1">
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                )}

                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo
                  </a>
                )}
              </div>
            )}
          </div>
        ))}

      {!projects?.some((project) =>
        Object.entries(project)
          .filter(([key]) => key !== "id")
          .some(([, value]) => value.trim() !== ""),
      ) && (
        <p className="text-sm text-gray-500">Your projects will appear here.</p>
      )}
    </section>
  );
};

export default ProjectsPreview;
