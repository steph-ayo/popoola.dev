export default function Footer() {
  return (
    <footer className="max-w-5xl mx-auto px-6 py-8 border-t border-line/60 flex flex-col sm:flex-row items-center justify-center gap-3">
      <p className="font-mono text-[11px] text-text-faint">
        © {new Date().getFullYear()} Popoola Stephen Ayomide
      </p>
    </footer>
  );
}
