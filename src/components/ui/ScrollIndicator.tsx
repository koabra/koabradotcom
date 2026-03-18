"use client";

import { motion } from "framer-motion";

type ScrollIndicatorProps = {
  targetId: string;
};

export function ScrollIndicator({ targetId }: ScrollIndicatorProps) {
  return (
    <button
      aria-label="Scroll to projects maze"
      onClick={() =>
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" })
      }
      className="group flex flex-col items-center gap-3 text-text-muted transition hover:text-accent-cyan"
    >
      <span className="font-mono text-xs uppercase tracking-[0.28em]">
        Explore Maze
      </span>
      <div className="flex h-10 w-6 justify-center rounded-full border border-accent-cyan/50 p-1">
        <motion.span
          className="h-2.5 w-2.5 rounded-full bg-accent-cyan"
          animate={{ y: [0, 16, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </button>
  );
}
