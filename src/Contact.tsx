// import { profile, education } from "./data";
import { profile } from "./data";

export default function Contact() {
  return (
    <section
      id="contact"
      className="max-w-5xl mx-auto px-6 py-24 border-t border-line/60"
    >
      <p className="font-mono text-xs text-text-faint mb-3">03 · Contact</p>
      <div className="grid md:grid-cols-[1.2fr_1fr] gap-12 items-start">
        <div>
          <h2 className="font-display font-semibold text-2xl sm:text-3xl text-text max-w-md">
            Open to entry level, junior and graduate trainee roles...
          </h2>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="font-mono text-sm px-5 py-3 bg-accent text-bg rounded font-medium hover:bg-accent/90 transition-colors"
            >
              {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm px-5 py-3 border border-line rounded text-text-dim hover:text-text hover:border-accent-dim transition-colors"
            >
              LinkedIn ↗
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm px-5 py-3 border border-line rounded text-text-dim hover:text-text hover:border-accent-dim transition-colors"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        {/* <div className="font-mono text-xs text-text-faint space-y-1 md:justify-self-end md:text-right">
          <p>{profile.phone}</p>
          <p>{profile.location}</p>
          <p className="pt-3 text-text-faint/80">{education.school}</p>
          <p>{education.degree}</p>
        </div> */}
      </div>
    </section>
  );
}
