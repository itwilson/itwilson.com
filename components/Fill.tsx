/** Marks content Ian still has to supply, or a section that isn't built yet. */
export function Fill({ children }: { children: React.ReactNode }) {
  return (
    <span className="border border-dashed border-night-3 box-decoration-clone px-2xs text-night-muted">
      {children}
    </span>
  );
}

/** Renders text, turning any part in [square brackets] into a placeholder. */
export function WithFills({ text }: { text: string }) {
  return text
    .split(/\[(.+?)\]/)
    .map((part, i) => (i % 2 ? <Fill key={i}>{part}</Fill> : part));
}
