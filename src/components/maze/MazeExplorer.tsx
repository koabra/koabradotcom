"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Project, ProjectCategory, projects } from "@/data/projects";
import { buildMazeEdges, buildMazeNodes } from "@/lib/maze-layout";
import { MazeTraces } from "@/components/maze/MazeTraces";
import { MazeNode } from "@/components/maze/MazeNode";
import { MazeControls } from "@/components/maze/MazeControls";
import { ProjectCard } from "@/components/project/ProjectCard";

const width = 1080;
const height = 620;
const INITIAL_SCALE = 1.25;
const MIN_SCALE = 0.7;
const MAX_SCALE = 2.8;

export function MazeExplorer() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [scale, setScale] = useState(INITIAL_SCALE);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [lastPoint, setLastPoint] = useState({ x: 0, y: 0 });

  const categories = useMemo(
    () =>
      Array.from(new Set(projects.flatMap((project) => project.category))).sort() as ProjectCategory[],
    [],
  );

  const [selectedCategories, setSelectedCategories] = useState<Set<ProjectCategory>>(
    new Set(categories),
  );

  const nodes = useMemo(() => buildMazeNodes(projects, width, height), []);
  const edges = useMemo(() => buildMazeEdges(projects), []);

  const visibleIds = useMemo(() => {
    return new Set(
      projects
        .filter((project) =>
          project.category.some((category) => selectedCategories.has(category)),
        )
        .map((project) => project.id),
    );
  }, [selectedCategories]);

  const allVisibleIds = useMemo(() => new Set(projects.map((project) => project.id)), []);

  const fitToVisibleNodes = useCallback(
    (ids: Set<string>) => {
      const visibleNodes = nodes.filter((node) => ids.has(node.id));
      if (visibleNodes.length === 0) {
        setScale(INITIAL_SCALE);
        setOffset({ x: 0, y: 0 });
        return;
      }

      const labelPadX = 120;
      const labelPadY = 52;
      const minX = Math.min(...visibleNodes.map((node) => node.x - node.radius - labelPadX));
      const maxX = Math.max(...visibleNodes.map((node) => node.x + node.radius + labelPadX));
      const minY = Math.min(...visibleNodes.map((node) => node.y - node.radius - labelPadY));
      const maxY = Math.max(...visibleNodes.map((node) => node.y + node.radius + labelPadY));
      const contentWidth = Math.max(1, maxX - minX);
      const contentHeight = Math.max(1, maxY - minY);
      const framePadding = 28;

      const fitScaleX = (width - framePadding * 2) / contentWidth;
      const fitScaleY = (height - framePadding * 2) / contentHeight;
      const nextScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, Math.min(fitScaleX, fitScaleY)));
      const centerX = minX + contentWidth / 2;
      const centerY = minY + contentHeight / 2;

      setScale(nextScale);
      setOffset({
        x: width / 2 - centerX * nextScale,
        y: height / 2 - centerY * nextScale,
      });
    },
    [nodes],
  );

  useEffect(() => {
    fitToVisibleNodes(visibleIds);
  }, [fitToVisibleNodes, visibleIds]);

  const selectedProject: Project | null =
    projects.find((project) => project.id === selectedId) ?? null;

  const hoveredProject: Project | null =
    projects.find((project) => project.id === hoveredId) ?? null;

  const pointerDown = (event: React.PointerEvent<SVGSVGElement>) => {
    setDragging(true);
    setLastPoint({ x: event.clientX, y: event.clientY });
  };

  const pointerMove = (event: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging) {
      return;
    }
    const deltaX = event.clientX - lastPoint.x;
    const deltaY = event.clientY - lastPoint.y;
    setOffset((prev) => ({ x: prev.x + deltaX, y: prev.y + deltaY }));
    setLastPoint({ x: event.clientX, y: event.clientY });
  };

  const pointerUp = () => setDragging(false);

  const onWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    event.preventDefault();
    const delta = event.deltaY > 0 ? -0.08 : 0.08;
    setScale((prev) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, prev + delta)));
  };

  const toggleCategory = (category: ProjectCategory) => {
    setSelectedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(category)) {
        next.delete(category);
      } else {
        next.add(category);
      }
      return next.size === 0 ? new Set(categories) : next;
    });
  };

  const activeId = hoveredId ?? selectedId;

  return (
    <section id="maze" className="terminal-grid border-y border-white/10 py-20">
      <div className="mx-auto grid w-full max-w-7xl gap-6 px-6 md:grid-cols-[1fr_280px] md:px-10">
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent-cyan">
              Neural Maze Explorer
            </p>
            <h2 className="text-3xl font-semibold text-text-primary md:text-4xl">
              Navigate linked projects as an interactive map
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-text-muted">
              Drag to pan, scroll to zoom, and select any node to open details.
              Connections represent shared categories and stack similarities.
            </p>
          </div>
          <div
            onWheel={onWheel}
            className="glass-card relative overflow-hidden rounded-2xl border border-white/10"
          >
            <div className="absolute left-4 top-4 z-10 rounded bg-black/50 px-3 py-1 font-mono text-xs text-text-muted">
              scale {scale.toFixed(2)}x
            </div>
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="h-[600px] w-full touch-none md:h-[680px]"
              onPointerDown={pointerDown}
              onPointerMove={pointerMove}
              onPointerUp={pointerUp}
              onPointerLeave={pointerUp}
            >
              <rect x={0} y={0} width={width} height={height} fill="#090a12" />
              <g transform={`translate(${offset.x} ${offset.y}) scale(${scale})`}>
                <MazeTraces
                  edges={edges}
                  nodes={nodes}
                  activeId={activeId}
                  visibleIds={visibleIds}
                />
                {projects.map((project) => {
                  const node = nodes.find((item) => item.id === project.id);
                  if (!node) {
                    return null;
                  }
                  return (
                    <MazeNode
                      key={project.id}
                      project={project}
                      node={node}
                      active={activeId === project.id}
                      hidden={!visibleIds.has(project.id)}
                      onHover={setHoveredId}
                      onSelect={setSelectedId}
                    />
                  );
                })}
              </g>
            </svg>
            {hoveredProject ? (
              <div className="pointer-events-none absolute bottom-4 left-4 rounded-lg border border-cyan-500/40 bg-black/70 px-3 py-2">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-cyan">
                  {hoveredProject.name}
                </p>
                <p className="text-xs text-text-muted">{hoveredProject.tagline}</p>
              </div>
            ) : null}
          </div>
          <ProjectCard project={selectedProject} onClose={() => setSelectedId(null)} />
        </div>
        <MazeControls
          categories={categories}
          selected={selectedCategories}
          onToggle={toggleCategory}
          onZoomIn={() => setScale((prev) => Math.min(prev + 0.12, MAX_SCALE))}
          onZoomOut={() => setScale((prev) => Math.max(prev - 0.12, MIN_SCALE))}
          onReset={() => {
            setSelectedId(null);
            setHoveredId(null);
            setSelectedCategories(new Set(categories));
            fitToVisibleNodes(allVisibleIds);
          }}
        />
      </div>
    </section>
  );
}
