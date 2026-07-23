import { projects } from "./data";

export default function Projects() {
  return (
    <section
      id="projects"
      className="max-w-5xl mx-auto px-6 py-24 border-t border-line/60"
    >
      <p className="font-mono text-xs text-text-faint mb-3">02 · Projects</p>
      <h2 className="font-display font-semibold text-2xl sm:text-3xl text-text mb-12">
        Things I've built, tested against real constraints.
      </h2>

      <div className="grid sm:grid-cols-2 gap-5">
        {projects.map((project) => (
          <div
            key={project.id}
            className="group rounded-lg border border-line bg-surface p-6 hover:border-accent-dim transition-colors flex flex-col"
          >
            <div className="flex items-start justify-between gap-3">
              <span
                className={`font-mono text-[11px] px-2 py-1 rounded border ${
                  project.category === "Backend"
                    ? "text-accent border-accent-dim bg-accent/5"
                    : "text-text-faint border-line"
                }`}
              >
                {project.category}
              </span>
              {project.status && (
                <span className="font-mono text-[11px] text-amber">
                  {project.status}
                </span>
              )}
            </div>

            <h3 className="font-display font-semibold text-lg text-text mt-4">
              {project.name}
            </h3>
            <p className="font-mono text-[12px] text-text-faint mt-1">
              {project.tagline}
            </p>
            <p className="text-sm text-text-dim leading-relaxed mt-4">
              {project.description}
            </p>
            <p className="text-sm text-text-dim leading-relaxed mt-3 italic">
              {project.role}
            </p>

            <div className="flex flex-wrap gap-2 mt-5 pt-5 border-t border-line/70 mt-auto">
              {project.tech.map((t) => (
                <span key={t} className="font-mono text-[11px] text-text-faint">
                  {t}
                  {project.tech.indexOf(t) < project.tech.length - 1
                    ? " ·"
                    : ""}
                </span>
              ))}
            </div>

            {(project.link || project.repo) && (
              <div className="mt-4 flex gap-4">
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs text-accent hover:underline"
                  >
                    Repo ↗
                  </a>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs text-accent hover:underline"
                  >
                    Live ↗
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
