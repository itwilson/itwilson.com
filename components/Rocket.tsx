/** The rocket from the film, also used on the contact page. Fills its container's width. */
export function Rocket({ flameClassName }: { flameClassName?: string }) {
  return (
    <svg
      viewBox="0 0 100 220"
      className="block w-full overflow-visible stroke-ink"
      strokeWidth="3"
      strokeLinejoin="round"
    >
      <g className={flameClassName} stroke="none">
        <g className="fill-night-accent">
          <path d="M38 170 C 38 200, 50 220, 50 220 C 50 220, 62 200, 62 170 Z" />
          <path
            className="fill-night-ink"
            d="M44 170 C 44 192, 50 206, 50 206 C 50 206, 56 192, 56 170 Z"
          />
        </g>
      </g>
      <path
        className="fill-(--color-plate-ink)"
        d="M50 4 C 74 30, 80 80, 74 150 L 26 150 C 20 80, 26 30, 50 4 Z"
      />
      <g className="fill-night-3">
        <path d="M50 4 C 60 15, 66 28, 69 40 L 31 40 C 34 28, 40 15, 50 4 Z" />
        <path d="M26 112 L 8 152 L 28 150 Z" />
        <path d="M74 112 L 92 152 L 72 150 Z" />
        <rect x="36" y="150" width="28" height="20" />
      </g>
      <rect
        className="fill-night-accent"
        x="37"
        y="63"
        width="26"
        height="26"
      />
    </svg>
  );
}
