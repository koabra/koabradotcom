"use client";

import { useEffect, useMemo, useState } from "react";

const lines = [
  "> initializing koabra.agent...",
  "> loading projects [########----] 67%",
  "> system online // explore the maze",
];

export function TerminalTyper() {
  const [lineIdx, setLineIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  const activeLine = useMemo(() => lines[lineIdx], [lineIdx]);

  useEffect(() => {
    const speed = deleting ? 22 : 36;
    const timer = setTimeout(() => {
      if (!deleting) {
        if (text.length < activeLine.length) {
          setText(activeLine.slice(0, text.length + 1));
        } else {
          setTimeout(() => setDeleting(true), 700);
        }
      } else if (text.length > 0) {
        setText(activeLine.slice(0, text.length - 1));
      } else {
        setDeleting(false);
        setLineIdx((prev) => (prev + 1) % lines.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [activeLine, deleting, text]);

  return (
    <p className="min-h-6 font-mono text-sm text-accent-green md:text-base">
      {text}
      <span className="ml-1 inline-block h-4 w-2 animate-pulse bg-accent-green/90 align-middle" />
    </p>
  );
}
