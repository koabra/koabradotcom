import { MazeEdge, MazeNode } from "@/lib/maze-layout";

type MazeTracesProps = {
  edges: MazeEdge[];
  nodes: MazeNode[];
  activeId: string | null;
  visibleIds: Set<string>;
};

export function MazeTraces({
  edges,
  nodes,
  activeId,
  visibleIds,
}: MazeTracesProps) {
  const nodeMap = new Map(nodes.map((node) => [node.id, node]));

  return (
    <g>
      {edges.map((edge) => {
        if (!visibleIds.has(edge.from) || !visibleIds.has(edge.to)) {
          return null;
        }

        const start = nodeMap.get(edge.from);
        const end = nodeMap.get(edge.to);
        if (!start || !end) {
          return null;
        }

        const isActive = activeId === edge.from || activeId === edge.to;
        return (
          <line
            key={`${edge.from}-${edge.to}`}
            x1={start.x}
            y1={start.y}
            x2={end.x}
            y2={end.y}
            stroke={isActive ? "#00e5ff" : "rgba(226, 232, 240, 0.2)"}
            strokeWidth={isActive ? 2.4 : Math.max(1, edge.weight * 0.45)}
            strokeDasharray={isActive ? "2 4" : "0"}
          />
        );
      })}
    </g>
  );
}
