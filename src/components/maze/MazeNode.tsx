import { Project } from "@/data/projects";
import { MazeNode as MazeNodeType } from "@/lib/maze-layout";

type MazeNodeProps = {
  project: Project;
  node: MazeNodeType;
  active: boolean;
  hidden: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
};

export function MazeNode({
  project,
  node,
  active,
  hidden,
  onHover,
  onSelect,
}: MazeNodeProps) {
  if (hidden) {
    return null;
  }

  return (
    <g
      onMouseEnter={() => onHover(project.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onSelect(project.id)}
      className="cursor-pointer transition-opacity"
    >
      <circle
        cx={node.x}
        cy={node.y}
        r={node.radius + 10}
        fill={active ? "rgba(0,229,255,0.18)" : "rgba(255,255,255,0.05)"}
      />
      <circle
        cx={node.x}
        cy={node.y}
        r={node.radius}
        fill={active ? "#00e5ff" : "#a855f7"}
        className="animate-[pulse-glow_2.2s_ease-in-out_infinite]"
      />
      <text
        x={node.x}
        y={node.y + node.radius + 16}
        textAnchor="middle"
        className={`fill-text-primary font-mono tracking-wider transition-opacity ${
          active ? "text-[13px] opacity-100" : "text-[11px] opacity-85"
        }`}
      >
        {project.name}
      </text>
    </g>
  );
}
