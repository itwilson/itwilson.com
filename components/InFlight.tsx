import type { CSSProperties, ReactNode } from "react";
import { WithFills } from "@/components/Fill";
import { OffscreenPause } from "@/components/OffscreenPause";
import { steps, type StepId } from "@/content/steps";
import styles from "./InFlight.module.css";

/** Where each option in the fan ends. The one at 58 gets picked. */
const fanEnds = [18, 38, 58, 66, 86, 106, 118];

const hammerScene = (
  <div className={styles.build}>
    <span className={styles.anvil} />
    <span className={styles.square} />
    <span className={`${styles.spark} ${styles.sparkLeft}`} />
    <span className={`${styles.spark} ${styles.sparkRight}`} />
    <span className={styles.hammer} />
  </div>
);

const fanScene = (
  <svg className={styles.fan} viewBox="0 0 200 132">
    {fanEnds.map((end, i) => (
      <path
        key={end}
        pathLength="1"
        className={end === 58 ? styles.picked : undefined}
        style={{ animationDelay: `${(i * 0.06).toFixed(2)}s` } as CSSProperties}
        d={`M20 66 C 80 66, 110 ${end}, 180 ${end}`}
      />
    ))}
    <rect x="12" y="59" width="14" height="14" />
  </svg>
);

const loopScene = (
  <svg className={styles.loop} viewBox="0 0 200 132">
    <path className={styles.goal} d="M0 88 H200" />
    <path
      className={styles.line}
      pathLength="1"
      d="M18 118 L50 110 L76 100 L98 84 L120 62 L142 40 L164 28 C 196 20, 200 70, 170 76 C 140 82, 112 76, 100 64"
    />
    <rect className={styles.home} x="94" y="58" width="12" height="12" />
  </svg>
);

/** Text in [square brackets] is still to be supplied, and shows as a placeholder. */
const cards: {
  title: string;
  org: string;
  line: string;
  step: StepId;
  scene: ReactNode;
}[] = [
  {
    title: "Skunkworks innovation",
    org: "Thrivent",
    line: "On a skunkworks team exploring the future of digital planning.",
    step: "build",
    scene: hammerScene,
  },
  {
    title: "Arcs",
    org: "EnContext",
    line: "Building the future of cross-disciplinary collaboration. Arcs connects design, development and product by pulling their existing data from many sources into one platform.",
    step: "ideate",
    scene: fanScene,
  },
  {
    title: "Artificial Ian",
    org: "This site",
    line: "An AI that knows my work and process. [How it’s built, once that’s decided]",
    step: "measure-iterate",
    scene: loopScene,
  },
];

/** What Ian is working on now, and the step each piece of work is in. */
export function InFlight() {
  return (
    <ul className="grid gap-lg md:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,4fr)]">
      {cards.map(({ title, org, line, step, scene }) => (
        <li
          key={title}
          className="border-2 border-night-3 bg-night text-night-ink"
        >
          <OffscreenPause className="flex h-full flex-col">
            <div
              aria-hidden="true"
              className="relative h-[132px] overflow-hidden border-b border-night-3 bg-night-deep"
            >
              {scene}
            </div>
            <div className="flex flex-1 flex-col gap-sm p-lg">
              <h3 className="text-xl">{title}</h3>
              <p className="font-outlier text-sm leading-[1.2] font-medium text-night-accent">
                {org}
              </p>
              <p className="leading-[1.5] text-night-muted">
                <WithFills text={line} />
              </p>
              <StepProgress step={step} />
            </div>
          </OffscreenPause>
        </li>
      ))}
    </ul>
  );
}

/** "Now in 06 Build", above a rail of eight segments. */
function StepProgress({ step }: { step: StepId }) {
  const current = steps.findIndex(({ id }) => id === step);
  const { name } = steps[current];

  return (
    <div className="mt-auto flex flex-col gap-xs pt-xs">
      <p className="font-outlier text-sm leading-[1.2] font-medium text-night-muted">
        Now in{" "}
        <b className="font-medium text-night-accent tabular-nums">
          0{current + 1}
        </b>{" "}
        {name.replace(" and ", " & ")}
      </p>
      <div
        role="img"
        aria-label={`Step ${current + 1} of 8, ${name}, in progress`}
        className="grid grid-cols-8 gap-2xs"
      >
        {steps.map(({ id }, i) => (
          <span
            key={id}
            className={`relative h-[4px] overflow-hidden ${
              i < current
                ? "bg-night-muted"
                : i === current
                  ? "bg-night-2"
                  : "bg-night-3"
            }`}
          >
            {i === current && <span className={styles.progress} />}
          </span>
        ))}
      </div>
    </div>
  );
}
