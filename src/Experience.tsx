import { experience } from "./data";

export default function Experience() {
  return (
    <section id="experience" className="max-w-5xl mx-auto px-6 py-24 border-t border-line/60">
      <p className="font-mono text-xs text-text-faint mb-3">02 · Experience</p>
      <h2 className="font-display font-semibold text-2xl sm:text-3xl text-text mb-12">
        Production experience, not tutorials.
      </h2>

      <div className="space-y-14">
        {experience.map((job) => (
          <div key={job.company} className="grid md:grid-cols-[220px_1fr] gap-6 md:gap-10">
            <div>
              <p className="font-display font-semibold text-lg text-text">{job.company}</p>
              <p className="text-sm text-text-dim mt-1">{job.role}</p>
              <p className="font-mono text-xs text-text-faint mt-3">{job.period}</p>
              <p className="font-mono text-xs text-text-faint">{job.location}</p>
            </div>

            <div>
              <ul className="space-y-3">
                {job.points.map((point, i) => (
                  <li key={i} className="text-sm text-text-dim leading-relaxed pl-4 border-l border-line">
                    {point}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mt-5">
                {job.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] px-2 py-1 rounded bg-surface border border-line text-text-faint"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
