"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { TerminalTyper } from "@/components/hero/TerminalTyper";
import { ScrollIndicator } from "@/components/ui/ScrollIndicator";
import { GlowButton } from "@/components/ui/GlowButton";

const ParticleNetwork = dynamic(
  () =>
    import("@/components/hero/ParticleNetwork").then(
      (mod) => mod.ParticleNetwork,
    ),
  { ssr: false },
);

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden border-b border-white/5">
      <div className="absolute inset-0">
        <ParticleNetwork />
      </div>
      <div className="scanline-overlay" />
      <div className="terminal-grid absolute inset-0 opacity-40" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-24 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl space-y-6"
        >
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent-cyan">
            Neural Portfolio Interface v1.0
          </p>
          <h1 className="text-glow text-4xl font-semibold leading-tight text-text-primary md:text-6xl">
            Koabra Portfolio <br />
            <span className="bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-green bg-clip-text text-transparent">
              The Neural Maze
            </span>
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-text-muted md:text-lg">
            Awe-inspiring, exploration-first showcase for Koabra's websites and
            apps. Navigate connected project nodes, uncover ideas, and launch
            each experience in an immersive flow.
          </p>
          <TerminalTyper />
          <div className="flex flex-wrap gap-3 pt-2">
            <GlowButton href="#maze">{"> enter maze"}</GlowButton>
            <GlowButton
              href="https://github.com"
              className="border-white/20 text-text-primary"
            >
              {"view github"}
            </GlowButton>
          </div>
        </motion.div>

        <div className="pt-6">
          <ScrollIndicator targetId="maze" />
        </div>
      </div>
    </section>
  );
}
