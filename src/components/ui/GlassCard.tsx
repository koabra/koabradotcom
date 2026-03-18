import { HTMLAttributes } from "react";

type GlassCardProps = HTMLAttributes<HTMLDivElement>;

export function GlassCard({ className = "", ...props }: GlassCardProps) {
  return (
    <div
      className={`glass-card rounded-2xl p-5 shadow-2xl shadow-cyan-500/10 ${className}`}
      {...props}
    />
  );
}
