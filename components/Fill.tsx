/** Marks content Ian still has to supply, or a section that isn't built yet. */
export function Fill({ children }: { children: React.ReactNode }) {
  return (
    <span className="border border-dashed border-night-3 box-decoration-clone px-2xs text-night-muted">
      {children}
    </span>
  );
}
