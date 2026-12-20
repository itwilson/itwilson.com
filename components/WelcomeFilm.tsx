"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { InlineScript } from "@/components/InlineScript";
import { WelcomeFilmStage } from "@/components/WelcomeFilmStage";
import { setFilm } from "@/lib/artificial-ian/chat";
import styles from "./WelcomeFilm.module.css";

const RESET = -1;
const ENDING = 9;

/** How long each scene lasts, in ms. `lateAt` is when its second beat lands. */
const timings: Record<number, { duration: number; lateAt?: number }> = {
  [RESET]: { duration: 250 },
  0: { duration: 2800 },
  1: { duration: 4200, lateAt: 2700 },
  2: { duration: 3000 },
  3: { duration: 3400 },
  4: { duration: 3800 },
  5: { duration: 3600 },
  6: { duration: 4400 },
  7: { duration: 4400, lateAt: 3200 },
  8: { duration: 4400, lateAt: 3400 },
};

/** The words for scenes 1 to 8. `late` replaces the name on the second beat. */
const stepWords: { name: string; line: string; late?: string }[] = [
  {
    name: "Discover",
    line: "The need, the users, the constraints.",
    late: "Found.",
  },
  { name: "Define", line: "The problem, the scope, what success means." },
  { name: "Ideate", line: "Many options, narrowed to one concept." },
  { name: "Validate", line: "The riskiest guess, tested cheaply." },
  {
    name: "Design & Architect",
    line: "The experience and the system, together.",
  },
  { name: "Build", line: "Built, tested and instrumented." },
  {
    name: "Ship",
    line: "Released, rolled out, put to use.",
    late: "Shipped.",
  },
  {
    name: "Measure & Iterate",
    line: "Results against the goals, then back to Discover.",
  },
];

const SEEN_KEY = "welcome-film-seen";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

// Storage can be blocked, so every use is guarded.
function shouldSkip() {
  if (window.matchMedia(REDUCED_MOTION).matches) return true;
  try {
    return localStorage.getItem(SEEN_KEY) !== null;
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    localStorage.setItem(SEEN_KEY, "1");
  } catch {}
}

/** The same check as shouldSkip, run before the first paint. */
const skipScript = `try{if(matchMedia("${REDUCED_MOTION}").matches||localStorage.getItem("${SEEN_KEY}")!==null)document.currentScript.parentElement.dataset.skip=""}catch{}`;

const neverChanges = () => () => {};

/**
 * The film that opens the home page. It plays once and rests on the ending.
 * Returning visitors, and people who prefer reduced motion, start there.
 */
export function WelcomeFilm() {
  const skips = useSyncExternalStore(neverChanges, shouldSkip, () => false);
  // Null until the film moves or someone replays it.
  const [position, setPosition] = useState<{
    scene: number;
    isLate: boolean;
  } | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isInView, setIsInView] = useState(true);
  const filmRef = useRef<HTMLElement>(null);
  // Time already spent in the current scene, so a pause picks up where it left off.
  const spent = useRef({ scene: RESET, ms: 0 });

  const scene = position?.scene ?? (skips ? ENDING : RESET);
  const isLate = position?.isLate ?? false;
  const isEnding = scene === ENDING;
  const isRunning = isPlaying && isInView && !isEnding;

  useEffect(() => {
    if (!isRunning) return;
    if (spent.current.scene !== scene) spent.current = { scene, ms: 0 };

    const { duration, lateAt } = timings[scene];
    const isBeforeLate = lateAt !== undefined && !isLate;
    const started = performance.now();
    const timer = setTimeout(
      () => {
        if (isBeforeLate) {
          setPosition({ scene, isLate: true });
        } else {
          setPosition({ scene: scene + 1, isLate: false });
          if (scene + 1 === ENDING) markSeen();
        }
      },
      (isBeforeLate ? lateAt : duration) - spent.current.ms,
    );

    return () => {
      clearTimeout(timer);
      spent.current.ms += performance.now() - started;
    };
  }, [isRunning, scene, isLate]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.intersectionRatio > 0.35),
      { threshold: [0, 0.35, 0.7] },
    );
    observer.observe(filmRef.current!);
    return () => observer.disconnect();
  }, []);

  // Tells the docked Artificial Ian when to stay out of the way.
  useEffect(() => {
    setFilm(isInView ? (isEnding ? "ending" : "playing") : null);
    return () => setFilm(null);
  }, [isInView, isEnding]);

  function control() {
    if (isEnding) {
      spent.current = { scene: RESET, ms: 0 };
      setPosition({ scene: RESET, isLate: false });
      setIsPlaying(true);
      return;
    }
    // Nothing moves on its own after a pause, so show the scene's second beat now.
    if (isPlaying) setPosition({ scene, isLate: true });
    setIsPlaying(!isPlaying);
  }

  const controlLabel = isEnding
    ? "Play the film again"
    : isPlaying
      ? "Pause the film"
      : "Play the film";
  const controlIcon = isEnding
    ? "M12 5V1L7 6l5 5V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z"
    : isPlaying
      ? "M6 4h4v16H6zM14 4h4v16h-4z"
      : "M7 4l13 8-13 8z";

  // Keep the neighbouring step's words in place while they fade in or out.
  const stepNumber = Math.min(Math.max(scene, 1), stepWords.length);
  const step = stepWords[stepNumber - 1];
  const shown = (isShown: boolean) =>
    `${styles.words} ${isShown ? styles.shown : ""}`;

  return (
    <section
      ref={filmRef}
      aria-label="Welcome"
      data-paused={!isPlaying || undefined}
      suppressHydrationWarning
      className={`relative flex flex-col md:min-h-[max(560px,calc(100dvh-72px))] ${styles.film} ${
        scene === RESET || (isEnding && position === null) ? styles.instant : ""
      }`}
    >
      <InlineScript html={skipScript} />
      <button
        type="button"
        onClick={control}
        aria-label={controlLabel}
        title={controlLabel}
        className="absolute top-md right-gutter z-(--z-raised) grid size-[44px] cursor-pointer place-items-center border-2 border-night-3 bg-night-2 transition-colors duration-short ease-out hover:bg-night-3 active:bg-night"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="size-[18px] fill-current"
        >
          <path d={controlIcon} />
        </svg>
      </button>

      <div className="relative h-[46vh] min-h-[280px] md:h-auto md:min-h-[260px] md:flex-1">
        <WelcomeFilmStage scene={Math.max(scene, 0)} isLate={isLate} />
      </div>

      <div className="flex flex-col items-center px-gutter pt-md pb-xl text-center md:pb-lg">
        <div className="relative w-full max-w-[56rem]">
          <div
            aria-hidden="true"
            className={`${shown(scene <= 0)} ${styles.opening}`}
          >
            <p className="mx-auto max-w-[36ch] pb-md text-lead leading-[1.35] font-medium text-night-muted">
              I’m Ian Wilson. I design experiences and services, shape products,
              and build them.
            </p>
            <p className={`${bigWords} text-display`}>
              From full stack to{" "}
              <span className="text-night-accent">full process.</span>
            </p>
          </div>
          <div
            aria-hidden="true"
            className={shown(scene >= 1 && scene < ENDING)}
          >
            <p className="pb-md font-outlier leading-none font-medium text-night-muted tabular-nums">
              <b className="font-medium text-night-accent">0{stepNumber}</b> /
              08
            </p>
            <p className={`${bigWords} text-display-s`}>
              {(isLate && step.late) || step.name}
            </p>
            <p className="mx-auto max-w-[32ch] pt-md text-lead leading-[1.4] text-night-muted">
              {step.line}
            </p>
          </div>
          {/* Always readable by screen readers and search engines, even mid-film. */}
          <div className={shown(isEnding)}>
            <h1 className="leading-[0.98]">
              Ideas change the world.
              <br />I make them real.
            </h1>
          </div>
        </div>
        <a
          href="#explore"
          onClick={markSeen}
          className="group mt-xl inline-flex flex-col items-center gap-sm active:translate-y-[1px]"
        >
          <span className="border-b-(length:--rule-bar) border-night-accent pb-xs font-display text-lg leading-none font-bold tracking-[0.02em] uppercase transition-colors duration-short ease-out group-hover:text-night-accent">
            Explore with me
          </span>
          <svg
            viewBox="0 0 28 40"
            aria-hidden="true"
            strokeWidth="3"
            strokeLinecap="square"
            className={`h-[40px] w-[28px] fill-none stroke-night-accent ${isEnding ? styles.nudge : ""}`}
          >
            <path d="M14 2 V36 M3 25 L14 36 L25 25" />
          </svg>
        </a>
      </div>
    </section>
  );
}

const bigWords =
  "font-display leading-[0.98] font-bold tracking-display text-balance uppercase";
