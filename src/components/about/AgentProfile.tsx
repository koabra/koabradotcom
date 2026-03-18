import { TerminalBlock } from "@/components/ui/TerminalBlock";

export function AgentProfile() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10">
      <div className="mb-7 space-y-2">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent-cyan">
          Agent Profile
        </p>
        <h2 className="text-3xl font-semibold text-text-primary md:text-4xl">
          Builder mindset, systems thinking, cinematic execution
        </h2>
      </div>
      <TerminalBlock title="agent://koabra/profile">
        <div className="space-y-2 px-4 py-4">
          <p>{'agent.name = "Koabra"'}</p>
          <p>{'agent.role = "Full-Stack Developer and Product Builder"'}</p>
          <p>{'agent.status = "ACTIVE"'}</p>
          <p>
            {
              'agent.skills = ["React", "Node.js", "TypeScript", "AI Workflows", "UX Systems"]'
            }
          </p>
          <p className="pt-2 text-text-muted">
            I design and ship web experiences where technology feels alive:
            elegant front-end systems, resilient backend logic, and interfaces
            that guide users through complexity with clarity.
          </p>
          <div className="flex flex-wrap gap-3 pt-3">
            <a
              href="https://github.com/koabra"
              target="_blank"
              rel="noreferrer noopener"
              className="rounded border border-accent-green/40 bg-accent-green/10 px-3 py-1 text-accent-green transition hover:bg-accent-green/20"
            >
              {"> ssh github.com/koabra"}
            </a>
            <a
              href="https://linkedin.com/in/abidrk"
              target="_blank"
              rel="noreferrer noopener"
              className="rounded border border-accent-cyan/40 bg-accent-cyan/10 px-3 py-1 text-accent-cyan transition hover:bg-accent-cyan/20"
            >
              {"> connect linkedin://koabra"}
            </a>
          </div>
        </div>
      </TerminalBlock>
    </section>
  );
}
