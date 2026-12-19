import type { CSSProperties } from "react";
import { Rocket } from "@/components/Rocket";
import styles from "./ContactStage.module.css";

export type StageLevel = 0 | 1 | 2 | 3 | 4;

const captions = [
  ["01", "Pick a path to begin."],
  ["01", "Discover. A good start."],
  ["02", "Define. Now I know who you are."],
  ["03", "Ideate. Plenty to start with."],
  ["07", "Ship. It’s on its way."],
];

/** Offsets from the centre, in stage units. The last two sit inside the crop marks. */
const marks = [
  [-30.65, -12.65],
  [-22.65, 7.35],
  [-38.65, 3.35],
  [-12.65, -20.65],
  [5.35, 17.35],
  [23.35, 9.35],
  [31.35, -16.65],
  [39.35, 5.35],
  [-6.65, 13.35],
  [17.35, -22.65],
  [-28.65, -22.65],
  [35.35, 19.35],
  [-40.65, 15.35],
  [3.35, -8.65],
  [8.35, 3.35],
  [-8.65, -5.65],
];

/** Where each path in the fan ends. The square follows the one at 100. */
const pathEnds = [20, 70, 100, 170, 230, 280, 320];

/** The visitor's note, moving through the first steps as they fill in the form. */
export function ContactStage({ level }: { level: StageLevel }) {
  const [number, caption] = captions[level];

  return (
    <>
      <div className="relative mt-lg h-[180px] border-2 border-night-3 bg-night-deep md:mt-xl md:h-[300px]">
        <div
          role="img"
          aria-label={`Your note, shown as an orange square moving through the first steps of Ian’s process. Now at ${number}, ${caption}`}
          data-level={level}
          className={styles.stage}
        >
          {marks.map(([x, y], i) => (
            <span
              key={i}
              className={`${styles.mark} ${i < marks.length - 2 ? styles.outer : ""}`}
              style={{ "--x": x, "--y": y } as CSSProperties}
            />
          ))}
          <span className={styles.ping} />
          <span className={styles.ping} />
          <span className={`${styles.crop} ${styles.topLeft}`} />
          <span className={`${styles.crop} ${styles.topRight}`} />
          <span className={`${styles.crop} ${styles.bottomLeft}`} />
          <span className={`${styles.crop} ${styles.bottomRight}`} />
          <svg className={styles.fan} viewBox="0 0 240 340">
            {pathEnds.map((end, i) => (
              <path
                key={end}
                pathLength="1"
                className={end === 100 ? styles.picked : undefined}
                style={{ "--delay": `${0.1 + i * 0.06}s` } as CSSProperties}
                d={`M0 170 C 100 170, 130 ${end}, 240 ${end}`}
              />
            ))}
          </svg>
          <span className={styles.ground} />
          <div className={styles.rocket}>
            <Rocket flameClassName={styles.flame} />
          </div>
          <span className={styles.square} />
          <p className={styles.word}>Sent.</p>
        </div>
      </div>
      <p
        aria-live="polite"
        className="flex items-baseline gap-sm pt-sm font-outlier text-sm leading-[1.3] font-medium text-night-muted"
      >
        <b className="font-medium text-night-accent tabular-nums">{number}</b>
        {caption}
      </p>
    </>
  );
}
