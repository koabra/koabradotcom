export function Footer() {
  return (
    <footer className="relative border-t border-white/10 px-6 py-10 md:px-10">
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-accent-cyan/80 to-transparent" />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 text-sm text-text-muted md:flex-row md:items-center md:justify-between">
        <p className="font-mono">Built by an agent, for agents.</p>
        <div className="flex items-center gap-5">
          <a className="hover:text-text-primary" href="#maze">
            Maze
          </a>
          <a className="hover:text-text-primary" href="https://github.com">
            GitHub
          </a>
          <a className="hover:text-text-primary" href="https://x.com">
            X
          </a>
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.2em]">
          © {new Date().getFullYear()} Koabra
        </p>
      </div>
    </footer>
  );
}
