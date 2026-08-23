import { profile } from "./data";

export default function Hero() {
  return (
    <section
      id="top"
      className="max-w-5xl mx-auto px-6 pt-40 pb-24 grid lg:grid-cols-[1.1fr_1fr] gap-14 items-center"
    >
      <div className="animate-fade-up">
        <p className="font-mono text-xs text-amber mb-5">
          {/* <span className="text-ok">●</span> available for work */}
          ...available for work
        </p>
        <h1 className="font-display font-semibold text-4xl sm:text-5xl leading-[1.08] text-text">
          I build the systems
          <br />
          behind the screen.
        </h1>
        <p className="mt-6 text-text-dim text-base sm:text-lg leading-relaxed max-w-md">
          {profile.summary}
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="font-mono text-sm px-5 py-3 bg-accent text-bg rounded font-medium hover:bg-accent/90 transition-colors"
          >
            View projects
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-sm px-5 py-3 border border-line rounded text-text-dim hover:text-text hover:border-accent-dim transition-colors"
          >
            GitHub ↗
          </a>
          <a
            href={profile.cv}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-sm px-5 py-3 border border-line rounded text-text-dim hover:text-text hover:border-accent-dim transition-colors"
          >
            Download CV
          </a>
        </div>
      </div>

      <div className="animate-fade-up [animation-delay:150ms]">
        <div className="rounded-lg border border-line bg-surface overflow-hidden shadow-2xl shadow-black/40">
          <div className="flex items-center gap-1.5 px-4 py-3 border-b border-line bg-surface-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-3 font-mono text-[11px] text-text-faint">
              request.http
            </span>
          </div>
          <div className="p-5 font-mono text-[13px] leading-relaxed">
            <p>
              <span className="text-amber">GET</span>{" "}
              <span className="text-text">/engineers/popoola-stephen</span>
            </p>
            <p className="text-text-faint mt-1">Accept: application/json</p>
            <div className="mt-4 pt-4 border-t border-line/70">
              <p className="text-ok">200 OK</p>
              <pre className="mt-2 whitespace-pre-wrap text-text-dim">
                {`{
  "name": "`}
                <span className="text-text">{profile.name}</span>
                {`",
  "role": "`}
                <span className="text-accent">{profile.role}</span>
                {`",
  "based_in": "`}
                <span className="text-text">{profile.location}</span>
                {`",
  "majoring_in": "backend systems",
  "also_ships": "frontend (when needed)",
  "open_to": ["entry level", "junior role"]`}
              </pre>
              <span className="text-text-dim">{"}"}</span>
              <span className="animate-blink text-accent">▌</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
