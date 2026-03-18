import { HTMLAttributes } from "react";

type TerminalBlockProps = HTMLAttributes<HTMLDivElement> & {
  title?: string;
};

export function TerminalBlock({
  className = "",
  title = "terminal://koabra",
  children,
  ...props
}: TerminalBlockProps) {
  return (
    <div
      className={`glass-card overflow-hidden rounded-xl border border-cyan-500/20 ${className}`}
      {...props}
    >
      <div className="flex items-center justify-between border-b border-cyan-500/20 bg-black/40 px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-300/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
        </div>
        <span className="font-mono text-xs text-text-muted">{title}</span>
      </div>
      <div className="font-mono text-sm leading-relaxed text-text-primary/90">
        {children}
      </div>
    </div>
  );
}
