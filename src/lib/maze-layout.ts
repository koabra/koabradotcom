import { Project } from "@/data/projects";

export type MazeNode = {
  id: string;
  x: number;
  y: number;
  radius: number;
};

export type MazeEdge = {
  from: string;
  to: string;
  weight: number;
};

function snap(value: number) {
  return Number(value.toFixed(3));
}

function hashCode(value: string) {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function seeded(seed: number, salt: number) {
  const value = Math.sin(seed * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function sharedStrength(a: Project, b: Project) {
  const categoryOverlap = a.category.filter((cat) => b.category.includes(cat)).length;
  const techOverlap = a.techStack.filter((tech) => b.techStack.includes(tech)).length;
  return categoryOverlap * 2 + techOverlap;
}

export function buildMazeEdges(projects: Project[]): MazeEdge[] {
  const edges: MazeEdge[] = [];
  for (let i = 0; i < projects.length; i += 1) {
    for (let j = i + 1; j < projects.length; j += 1) {
      const strength = sharedStrength(projects[i], projects[j]);
      if (strength > 0) {
        edges.push({
          from: projects[i].id,
          to: projects[j].id,
          weight: strength,
        });
      }
    }
  }

  // Guarantee each node has at least one edge for navigability.
  for (const project of projects) {
    const alreadyLinked = edges.some(
      (edge) => edge.from === project.id || edge.to === project.id,
    );
    if (alreadyLinked || projects.length <= 1) {
      continue;
    }

    const nearest = projects
      .filter((candidate) => candidate.id !== project.id)
      .map((candidate) => ({
        id: candidate.id,
        score:
          sharedStrength(project, candidate) +
          (project.featured === candidate.featured ? 1 : 0),
      }))
      .sort((a, b) => b.score - a.score)[0];

    edges.push({
      from: project.id,
      to: nearest.id,
      weight: Math.max(1, nearest.score),
    });
  }

  return edges;
}

export function buildMazeNodes(
  projects: Project[],
  width: number,
  height: number,
): MazeNode[] {
  const centerX = width / 2;
  const centerY = height / 2;
  const primaryCategories = Array.from(
    new Set(projects.map((project) => project.category[0] ?? "web-app")),
  );
  const clusterRadius = Math.min(width, height) * 0.32;
  const clusterCenters = new Map<string, { x: number; y: number }>();

  primaryCategories.forEach((category, idx) => {
    const angle = (idx / Math.max(1, primaryCategories.length)) * Math.PI * 2;
    clusterCenters.set(category, {
      x: centerX + Math.cos(angle) * clusterRadius,
      y: centerY + Math.sin(angle) * clusterRadius * 0.75,
    });
  });

  const groupedProjects = new Map<string, Project[]>();
  projects.forEach((project) => {
    const category = project.category[0] ?? "web-app";
    const group = groupedProjects.get(category) ?? [];
    group.push(project);
    groupedProjects.set(category, group);
  });

  const nodeMap = new Map<string, MazeNode>();

  groupedProjects.forEach((group, category) => {
    const anchor = clusterCenters.get(category) ?? { x: centerX, y: centerY };
    const miniRadius = Math.max(72, Math.min(width, height) * 0.13);
    const draftNodes: MazeNode[] = group.map((project) => {
      const seed = hashCode(`${category}:${project.id}`);
      const theta = seeded(seed, 1) * Math.PI * 2;
      const radial = miniRadius * (0.35 + seeded(seed, 2) * 0.75);
      const skewX = 0.82 + seeded(seed, 3) * 0.44;
      const skewY = 0.7 + seeded(seed, 4) * 0.5;
      const featureBoost = project.featured ? 1.2 : 1;

      return {
        id: project.id,
        x: snap(anchor.x + Math.cos(theta) * radial * skewX),
        y: snap(anchor.y + Math.sin(theta) * radial * skewY),
        radius: snap(12 * featureBoost),
      };
    });

    // Relax nodes so they spread organically and avoid polygon/ring patterns.
    for (let pass = 0; pass < 24; pass += 1) {
      for (let i = 0; i < draftNodes.length; i += 1) {
        for (let j = i + 1; j < draftNodes.length; j += 1) {
          const a = draftNodes[i];
          const b = draftNodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const distance = Math.hypot(dx, dy) || 0.001;
          const minGap = a.radius + b.radius + 60;
          if (distance >= minGap) {
            continue;
          }
          const overlap = (minGap - distance) * 0.52;
          const ux = dx / distance;
          const uy = dy / distance;
          a.x -= ux * overlap;
          a.y -= uy * overlap;
          b.x += ux * overlap;
          b.y += uy * overlap;
        }
      }

      draftNodes.forEach((node) => {
        const dx = node.x - anchor.x;
        const dy = node.y - anchor.y;
        const pull = 0.028;
        node.x -= dx * pull;
        node.y -= dy * pull;
      });
    }

    const maxSpreadX = miniRadius * 1.35;
    const maxSpreadY = miniRadius * 1.2;
    draftNodes.forEach((node) => {
      const relX = node.x - anchor.x;
      const relY = node.y - anchor.y;
      node.x = anchor.x + Math.max(-maxSpreadX, Math.min(maxSpreadX, relX));
      node.y = anchor.y + Math.max(-maxSpreadY, Math.min(maxSpreadY, relY));
      node.x = snap(node.x);
      node.y = snap(node.y);
    });

    draftNodes.forEach((node) => {
      nodeMap.set(node.id, node);
    });
  });

  // Keep these projects consistently on the left side.
  const leftAnchors: Record<string, { x: number; y: number }> = {
    informedkerala: { x: width * 0.19, y: height * 0.36 },
    carenest: { x: width * 0.21, y: height * 0.58 },
  };
  Object.entries(leftAnchors).forEach(([id, target]) => {
    const node = nodeMap.get(id);
    if (!node) {
      return;
    }
    node.x = target.x;
    node.y = target.y;
    node.x = snap(node.x);
    node.y = snap(node.y);
  });

  return projects
    .map((project) => nodeMap.get(project.id))
    .filter((node): node is MazeNode => Boolean(node))
    .map((node) => ({
      ...node,
      x: snap(node.x),
      y: snap(node.y),
      radius: snap(node.radius),
    }));
}
