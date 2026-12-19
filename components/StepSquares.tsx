import { steps, type StepId } from "@/content/steps";

/** Lines up eight columns, one per step. Shared by the squares and the map header. */
export const stepColumns = "grid grid-cols-8 gap-2xs";

/**
 * A row of eight squares, orange for each step used. Decorative: say which
 * steps were used in the text or label of whatever contains it.
 */
export function StepSquares({
  used,
  highlight,
  delay = 0,
}: {
  used: readonly StepId[];
  highlight?: StepId | null;
  /** Seconds to wait before the first square pops in. */
  delay?: number;
}) {
  return (
    <span aria-hidden="true" className={stepColumns}>
      {steps.map(({ id }, i) => (
        <span
          key={id}
          className={`grid h-[44px] place-items-center ${highlight === id ? "bg-night-2/70" : ""}`}
        >
          <span
            className={`size-[16px] print-color-exact sm:size-[22px] ${
              used.includes(id)
                ? "animate-pop bg-night-accent motion-reduce:animate-none print:animate-none"
                : "scale-[0.28] bg-night-3"
            }`}
            style={{ animationDelay: `${(delay + i * 0.05).toFixed(2)}s` }}
          />
        </span>
      ))}
    </span>
  );
}
