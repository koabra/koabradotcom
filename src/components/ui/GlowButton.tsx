"use client";

import { motion } from "framer-motion";

type GlowButtonProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function GlowButton({ href, children, className = "" }: GlowButtonProps) {
  const external = href.startsWith("http");

  return (
    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer noopener" : undefined}
        className={`neon-glow inline-flex items-center gap-2 rounded-full border border-accent-cyan/40 bg-accent-cyan/10 px-5 py-2.5 font-mono text-sm text-accent-cyan transition-colors hover:bg-accent-cyan/20 ${className}`}
      >
        {children}
      </a>
    </motion.div>
  );
}
