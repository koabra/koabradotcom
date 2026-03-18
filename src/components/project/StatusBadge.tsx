import { ProjectStatus } from "@/data/projects";

const statusColor: Record<ProjectStatus, string> = {
  live: "bg-green-400",
  beta: "bg-yellow-300",
  archived: "bg-slate-400",
  "coming-soon": "bg-violet-400",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1 font-mono text-xs uppercase tracking-wider text-text-primary">
      <span className={`h-2 w-2 rounded-full ${statusColor[status]}`} />
      {status}
    </span>
  );
}
