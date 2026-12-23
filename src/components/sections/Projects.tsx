import { projects } from "@/content/projects";
import ProjectCards from "./ProjectCards";

export default function Projects() {
  return (
    <section id="projects" className="section-container">
      <h2 className="text-4xl font-bold text-gray-100 mb-12 text-center">
        Featured Engineering Work
      </h2>
      <ProjectCards
        cards={projects.map((project) => ({
          id: project.id,
          name: project.name,
          summary: (
            <>
              <div className="flex justify-between items-start mb-4 pr-14">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-100 mb-2">
                    {project.name}
                  </h3>
                  <p className="text-gray-400">{project.description}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-gray-800 text-gray-400 text-sm rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {project.timeframe && (
                <p className="text-gray-400 text-sm">
                  {project.timeframe} • {project.year}
                </p>
              )}
            </>
          ),
          details: (
            <>
              {" "}
              <div className="relative mt-6 pt-6 border-t border-gray-800 space-y-4 animate-fade-in">
                <div>
                  <h4 className="text-lg font-semibold text-blue-400 mb-2">
                    Challenge
                  </h4>
                  <p className="text-gray-400">{project.challenge}</p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-blue-400 mb-2">
                    Solution
                  </h4>
                  <p className="text-gray-400">{project.solution}</p>
                </div>
                {project.architecture && (
                  <figure>
                    <figcaption className="text-lg font-semibold text-blue-400 mb-2">
                      Architecture overview
                    </figcaption>
                    <ol
                      className="flex flex-wrap gap-2"
                      aria-label="Architecture stages"
                    >
                      {project.architecture.map((stage, index) => (
                        <li
                          key={stage}
                          className="border border-gray-700 rounded-lg px-3 py-2 text-gray-300 text-sm"
                        >
                          <span aria-hidden="true">{index + 1}. </span>
                          {stage}
                        </li>
                      ))}
                    </ol>
                    <p className="text-xs text-gray-400 mt-2">
                      Simplified conceptual flow.
                    </p>
                  </figure>
                )}
                {project.engineeringDecisions && (
                  <div>
                    <h4 className="text-lg font-semibold text-blue-400 mb-2">
                      Engineering decisions
                    </h4>
                    <ul className="list-disc pl-5 space-y-2 text-gray-400">
                      {project.engineeringDecisions.map((decision) => (
                        <li key={decision}>{decision}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {project.outcome && (
                  <div>
                    <h4 className="text-lg font-semibold text-emerald-400 mb-2">
                      Outcome
                    </h4>
                    <p className="text-gray-400">{project.outcome}</p>
                  </div>
                )}
              </div>
            </>
          ),
        }))}
      />
    </section>
  );
}
