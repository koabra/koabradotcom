import { ProjectCategory } from "@/data/projects";

type MazeControlsProps = {
  categories: ProjectCategory[];
  selected: Set<ProjectCategory>;
  onToggle: (category: ProjectCategory) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
};

export function MazeControls({
  categories,
  selected,
  onToggle,
  onZoomIn,
  onZoomOut,
  onReset,
}: MazeControlsProps) {
  return (
    <div className="space-y-4">
      <div className="glass-card rounded-xl p-3">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
          filters
        </p>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const active = selected.has(category);
            return (
              <button
                key={category}
                type="button"
                onClick={() => onToggle(category)}
                className={`rounded-full border px-3 py-1 font-mono text-xs uppercase tracking-wider transition ${
                  active
                    ? "border-accent-cyan/60 bg-accent-cyan/20 text-accent-cyan"
                    : "border-white/10 bg-black/30 text-text-muted hover:text-text-primary"
                }`}
              >
                [{active ? "x" : " "}] {category}
              </button>
            );
          })}
        </div>
      </div>
      <div className="glass-card flex items-center gap-2 rounded-xl p-3">
        <button
          type="button"
          onClick={onZoomIn}
          className="rounded border border-white/10 bg-black/30 px-3 py-1 font-mono text-sm hover:border-cyan-500/60"
        >
          +
        </button>
        <button
          type="button"
          onClick={onZoomOut}
          className="rounded border border-white/10 bg-black/30 px-3 py-1 font-mono text-sm hover:border-cyan-500/60"
        >
          -
        </button>
        <button
          type="button"
          onClick={onReset}
          className="rounded border border-white/10 bg-black/30 px-3 py-1 font-mono text-xs uppercase tracking-wider text-text-muted hover:text-text-primary"
        >
          reset viewport
        </button>
      </div>
    </div>
  );
}
