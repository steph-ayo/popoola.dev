import { stack } from "./data";

const groups = [
  { label: "Backend", items: stack.backend, emphasis: true },
  { label: "Frontend", items: stack.frontend, emphasis: false },
  { label: "Tools", items: stack.tools, emphasis: false },
];

export default function Stack() {
  return (
    <section
      id="stack"
      className="max-w-5xl mx-auto px-6 py-24 border-t border-line/60"
    >
      <p className="font-mono text-xs text-text-faint mb-3">01 · Stack</p>
      <h2 className="font-display font-semibold text-2xl sm:text-3xl text-text mb-12 max-w-lg">
        Three years frontend taught me how software gets used. Now I'm building
        what runs underneath it.
      </h2>

      <div className="grid sm:grid-cols-3 gap-8">
        {groups.map((group) => (
          <div key={group.label}>
            <p
              className={`font-mono text-xs mb-4 pb-3 border-b ${
                group.emphasis
                  ? "text-accent border-accent-dim"
                  : "text-text-faint border-line"
              }`}
            >
              {group.label}
            </p>
            <ul className="space-y-2.5">
              {group.items.map((item) => (
                <li key={item} className="text-sm text-text-dim">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
