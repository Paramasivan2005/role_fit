import React from "react";

const ProjectsForm = ({
  projects,
  onProjectChange,
  onAddProject,
  onRemoveProject,
}) => {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-gray-800">Projects</h3>
        <p className="text-sm text-gray-500">
          Showcase your projects, technologies and contributions.
        </p>
      </div>

      {projects.map((project, index) => (
        <div
          key={project.id}
          className="border border-gray-200 rounded-xl p-5 space-y-4"
        >
          <div className="flex justify-between items-center">
            <h4 className="font-semibold text-gray-700">Project {index + 1}</h4>

            {projects.length > 1 && (
              <button
                type="button"
                onClick={() => onRemoveProject(index)}
                className="text-sm text-red-500 hover:text-red-700"
              >
                Remove
              </button>
            )}
          </div>

          {[
            ["projectName", "Project Name", "Enter project name"],
            ["technologies", "Technologies", "React, Node.js, PostgreSQL"],
            ["githubUrl", "GitHub URL", "https://github.com/..."],
            ["liveDemoUrl", "Live Demo URL", "https://..."],
          ].map(([field, label, placeholder]) => (
            <div key={field}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {label}
              </label>

              <input
                type="text"
                value={project[field]}
                onChange={(e) => onProjectChange(index, field, e.target.value)}
                placeholder={placeholder}
                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ))}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>

            <textarea
              rows={4}
              value={project.description}
              onChange={(e) =>
                onProjectChange(index, "description", e.target.value)
              }
              placeholder={
                "Developed a responsive user interface.\nBuilt REST APIs using Node.js.\nIntegrated PostgreSQL database."
              }
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />

            <p className="text-xs text-gray-500 mt-2">
              Press Enter to add the next bullet point.
            </p>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={onAddProject}
        className="px-4 py-2 border border-blue-500 text-blue-600 rounded-lg hover:bg-blue-50"
      >
        + Add Another Project
      </button>
    </div>
  );
};

export default ProjectsForm;
