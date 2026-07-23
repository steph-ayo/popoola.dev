const links = [
  { href: "#stack", label: "Stack" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-line/60 bg-bg/80 backdrop-blur-md">
      <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="font-mono text-sm text-text tracking-tight">
          popoola<span className="text-accent">.dev</span>
        </a>
        <ul className="hidden sm:flex items-center gap-8 font-mono text-xs text-text-dim">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-text transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="font-mono text-xs px-3 py-1.5 border border-line rounded text-text-dim hover:text-text hover:border-accent-dim transition-colors"
        >
          Get in touch
        </a>
      </nav>
    </header>
  );
}
