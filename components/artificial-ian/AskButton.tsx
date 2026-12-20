"use client";

import Image from "next/image";
import { ask } from "@/lib/artificial-ian/chat";
import portrait from "@/public/ian/low-poly.jpg";
import styles from "./ArtificialIan.module.css";

/** Opens the chat with a question already asked. */
export function AskButton({
  question,
  about,
  children = "Ask Artificial Ian",
}: {
  question: string;
  /** Tells buttons with the same words apart for screen readers. */
  about?: string;
  children?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => ask(question)}
      aria-label={about && `${children} about ${about}`}
      className="inline-flex min-h-[44px] cursor-pointer items-center gap-sm self-start border border-night-3 py-xs pr-sm pl-xs text-sm leading-[1.2] font-medium whitespace-nowrap transition-colors duration-short ease-out hover:border-night-accent hover:bg-night-2 active:bg-night-3 print:hidden"
    >
      <Image
        src={portrait}
        alt=""
        sizes="28px"
        className={`size-[28px] object-cover shadow-[0_0_0_2px_var(--night-accent)] ${styles.blobShape}`}
      />
      {children}
    </button>
  );
}
