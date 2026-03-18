export function TechTag({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-accent-cyan">
      {label}
    </span>
  );
}
