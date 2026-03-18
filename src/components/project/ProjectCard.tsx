"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Project } from "@/data/projects";
import { useMouseParallax } from "@/hooks/useMouseParallax";
import { GlassCard } from "@/components/ui/GlassCard";
import { TechTag } from "@/components/project/TechTag";
import { StatusBadge } from "@/components/project/StatusBadge";

type ProjectCardProps = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectCard({ project, onClose }: ProjectCardProps) {
  const { style, onMouseMove, onMouseLeave } = useMouseParallax();

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.28 }}
          className="w-full"
        >
          <GlassCard className="relative overflow-hidden border border-cyan-500/20 p-0">
            <button
              type="button"
              className="absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 font-mono text-xs text-text-muted transition hover:text-text-primary"
              onClick={onClose}
            >
              close
            </button>
            <div className="grid gap-5 p-5 md:grid-cols-2">
              <div
                className="overflow-hidden rounded-xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/20 via-violet-500/20 to-green-400/20 p-3 transition-transform duration-150"
                onMouseMove={onMouseMove}
                onMouseLeave={onMouseLeave}
                style={style}
              >
                <div className="relative h-52 rounded-lg border border-white/10 bg-black/20 p-4">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,229,255,0.25),transparent_35%),radial-gradient(circle_at_80%_80%,rgba(168,85,247,0.24),transparent_36%)]" />
                  <div className="relative flex h-full items-end justify-between">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
                      {project.year}
                    </p>
                    <StatusBadge status={project.status} />
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-cyan">
                  project://{project.id}
                </p>
                <h3 className="text-2xl font-semibold text-text-primary">
                  {project.name}
                </h3>
                <p className="text-sm text-text-muted">{project.tagline}</p>
                <p className="text-sm leading-relaxed text-text-primary/85">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <TechTag key={tech} label={tech} />
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="neon-glow rounded-full border border-accent-green/40 bg-accent-green/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-accent-green transition hover:bg-accent-green/20"
                  >
                    {"> open project --new-tab"}
                  </a>
                  {project.sourceUrl ? (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="rounded-full border border-white/20 bg-black/40 px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-text-muted transition hover:text-text-primary"
                    >
                      {"view source"}
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
