export function Marquee({ items }: { items: string[] }) {
  const content = (
    <>
      {items.map((text, idx) => (
        <span key={`${text}-${idx}`} className="inline-flex items-center gap-8 pr-8">
          <span>{text}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-accent/60" aria-hidden />
        </span>
      ))}
    </>
  );

  return (
    <div
      className="overflow-hidden border-b border-line bg-surface-2/40 py-4"
      aria-hidden
    >
      <div className="marquee-track font-mono text-xs font-medium uppercase tracking-[0.2em] text-muted">
        <div className="flex items-center whitespace-nowrap">{content}</div>
        <div className="flex items-center whitespace-nowrap">{content}</div>
      </div>
    </div>
  );
}
