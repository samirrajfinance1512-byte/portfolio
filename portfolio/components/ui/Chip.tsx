export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-border bg-bg-elevated px-2.5 py-1 font-mono text-[11px] text-text-secondary tracking-wide">
      {children}
    </span>
  );
}
