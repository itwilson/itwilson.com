import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { openChat } from "@/lib/artificial-ian/chat";
import { Rocket } from "@/components/Rocket";
import styles from "./WelcomeFilm.module.css";

const u = (units: number) => `calc(${units} * var(--u))`;

const stars = [
  [8, 12],
  [22, 30],
  [38, 8],
  [55, 22],
  [68, 6],
  [86, 18],
  [93, 40],
  [74, 52],
];

/** Faint marks around the idea: x, y, and when the sonar reaches each one. */
const marks = [
  [-30.6, -12.6, 1.45],
  [-22.6, 7.4, 1.05],
  [-38.6, 3.4, 1.72],
  [-12.6, -20.6, 1.05],
  [5.4, 17.4, 0.85],
  [23.4, 9.4, 1.17],
  [31.4, -16.6, 1.61],
  [39.4, 5.4, 1.82],
  [-6.6, 13.4, 0.69],
  [17.4, -22.6, 1.28],
  [-28.6, -22.6, 1.6],
  [35.4, 19.4, 1.85],
  [-40.6, 15.4, 1.94],
  [3.4, -8.6, 0.4],
  // These two stay inside the frame in scene 2.
  [9.4, 3.4, 0.48],
  [-8.6, -6.6, 0.45],
];

/** Where each option in the fan ends. The idea follows the one at 100. */
const pathEnds = [20, 70, 100, 170, 230, 280, 320];

/** How far each block in the stack is out of line. The third gets knocked out. */
const blockOffsets = [0.6, -0.4, 0.5, -0.6, 0.3];

const description =
  "A short film of how Ian works: one idea, an orange square, travels through eight steps. A sonar finds it; crop marks frame it; it is picked from a fan of options; it replaces the weak block in a stack; two orbits come into line around it; it is hammered into shape on an anvil; it rides a rocket; and a line rises past the goal and loops back home to it.";

/** The film's pictures. Every scene is always here; `scene` decides what shows. */
export function WelcomeFilmStage({
  scene,
  isLate,
}: {
  scene: number;
  isLate: boolean;
}) {
  function layer(number: number, children: ReactNode, className = "") {
    return (
      <div
        className={`${styles.layer} ${scene === number ? styles.on : ""} ${className}`}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      data-scene={scene}
      data-late={isLate || undefined}
      className={styles.stage}
    >
      {/* First, so the styles can reach the portrait behind it. */}
      <button
        type="button"
        onClick={openChat}
        aria-label="Ask Artificial Ian, an AI, about Ian’s work and process"
        className={styles.portraitButton}
      />
      <div role="img" aria-label={description} className={styles.art}>
        {layer(
          7,
          stars.map(([left, top]) => (
            <span key={left} style={{ left: `${left}%`, top: `${top}%` }} />
          )),
          styles.stars,
        )}

        {marks.map(([x, y, delay], i) => (
          <span
            key={i}
            className={`${styles.mark} ${i < marks.length - 2 ? styles.outer : ""}`}
            style={
              {
                left: `calc(var(--cx) + ${u(x)})`,
                top: `calc(50% + ${u(y)})`,
                "--d": `${delay}s`,
              } as CSSProperties
            }
          />
        ))}

        {layer(
          1,
          <>
            <span className={styles.ping} />
            <span className={`${styles.ping} ${styles.ping2}`} />
            <span className={`${styles.ping} ${styles.ping3}`} />
            <span className={styles.lock} />
          </>,
        )}

        {layer(
          2,
          <>
            <span className={styles.scope} />
            <span className={`${styles.crop} ${styles.topLeft}`} />
            <span className={`${styles.crop} ${styles.topRight}`} />
            <span className={`${styles.crop} ${styles.bottomLeft}`} />
            <span className={`${styles.crop} ${styles.bottomRight}`} />
          </>,
        )}

        {layer(
          3,
          <svg className={styles.fan} viewBox="0 0 300 340">
            {pathEnds.map((end, i) => (
              <path
                key={end}
                pathLength="1"
                className={end === 100 ? styles.picked : undefined}
                style={
                  { "--d": `${(0.1 + i * 0.07).toFixed(2)}s` } as CSSProperties
                }
                d={`M0 170 C 120 170, 150 ${end}, 260 ${end}`}
              />
            ))}
          </svg>,
        )}

        {layer(
          4,
          <>
            <span className={styles.base} />
            <div className={styles.stack}>
              {blockOffsets.map((offset, i) => (
                <span
                  key={i}
                  className={`${styles.block} ${i === 2 ? styles.weak : ""}`}
                  style={{ top: u(i * 4), left: u(offset) }}
                />
              ))}
            </div>
          </>,
        )}

        {layer(
          5,
          <div className={styles.orbit}>
            <div className={`${styles.ring} ${styles.ringOuter}`}>
              <i />
              <span className={styles.spin} />
            </div>
            <div className={`${styles.ring} ${styles.ringInner}`}>
              <i />
              <span className={styles.spin} />
            </div>
            <span className={`${styles.label} ${styles.labelLeft}`}>
              experience
            </span>
            <span className={`${styles.label} ${styles.labelRight}`}>system</span>
          </div>,
        )}

        {layer(
          6,
          <>
            <span className={styles.anvilFoot} />
            <span className={styles.anvilWaist} />
            <span className={styles.anvilTop} />
            <span className={`${styles.spark} ${styles.sparkLeft}`} />
            <span className={`${styles.spark} ${styles.sparkRight}`} />
            <div className={styles.hammer}>
              <span className={styles.hammerHandle} />
              <span className={styles.hammerHead} />
            </div>
          </>,
        )}

        {layer(
          7,
          <>
            <span className={styles.ground} />
            <div className={styles.rocket}>
              <div className={styles.shake}>
                <Rocket flameClassName={styles.flame} />
              </div>
            </div>
            <div className={styles.smoke}>
              <span style={{ left: 0, width: "46%" }} />
              <span style={{ left: "30%", bottom: "10%", width: "52%" }} />
              <span style={{ right: 0, width: "44%" }} />
            </div>
          </>,
        )}

        {layer(
          8,
          <>
            <svg className={styles.loop} viewBox="0 0 800 520">
              <path className={styles.goal} d="M0 340 H800" />
              <text x="12" y="326">
                goal
              </text>
              <path
                className={styles.line}
                pathLength="1"
                d="M40 470 L140 452 L220 430 L300 404 L380 330 L460 252 L540 182 L620 142 L700 122 C 800 110, 830 270, 700 300 C 580 326, 450 312, 400 260"
              />
            </svg>
            <span className={`${styles.ping} ${styles.pingLate}`} />
          </>,
        )}

        <span className={styles.idea} />

        <span className={styles.halo} />
        <div className={styles.portrait}>
          <Image src="/ian/photo.jpg" alt="" fill sizes="480px" loading="eager" />
          <Image
            src="/ian/low-poly.jpg"
            alt=""
            fill
            sizes="480px"
            loading="eager"
            className={styles.lowPoly}
          />
          <span className={styles.scan} />
        </div>
        <p className={styles.caption}>
          <b>A</b>rtificial <b>I</b>an
          <span>Ask me about my work and how I do it</span>
        </p>
      </div>
    </div>
  );
}
