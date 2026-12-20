"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChatPanel } from "@/components/artificial-ian/ChatPanel";
import { closeChat, openChat, useChat } from "@/lib/artificial-ian/chat";
import portrait from "@/public/ian/low-poly.jpg";
import styles from "./ArtificialIan.module.css";

const PANEL_ID = "artificial-ian";
const neverChanges = () => () => {};

/** The portrait docked in the corner of every page, and the chat it opens. */
export function ArtificialIan() {
  const { isOpen, film } = useChat();
  const isReady = useSyncExternalStore(
    neverChanges,
    () => true,
    () => false,
  );
  const [hasHinted, setHasHinted] = useState(false);
  const blobRef = useRef<HTMLButtonElement>(null);

  function close() {
    closeChat();
    blobRef.current?.focus();
  }

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // The film ends on the same portrait, so the dock stays away until it has.
  const isShown = isReady && (isOpen || film !== "playing");
  const isLate = film === "ending" && !isOpen;

  return (
    <>
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={close}
          className="fixed inset-0 z-(--z-chat) print:hidden"
        />
      )}
      <div
        className={`${styles.dock} ${isShown ? styles.shown : ""} ${isLate ? styles.late : ""} pointer-events-none fixed right-sm bottom-sm left-sm z-(--z-chat) flex flex-col items-end gap-sm sm:right-lg sm:bottom-lg sm:left-lg print:hidden`}
      >
        {isOpen && <ChatPanel id={PANEL_ID} onClose={close} />}
        <div className="flex items-center gap-sm">
          {!hasHinted && !isOpen && (
            <span
              aria-hidden="true"
              onAnimationEnd={() => setHasHinted(true)}
              className={`${styles.hint} font-outlier text-sm leading-[1.2] font-medium whitespace-nowrap`}
            >
              Ask Artificial Ian
            </span>
          )}
          <button
            ref={blobRef}
            type="button"
            onClick={isOpen ? close : openChat}
            aria-expanded={isOpen}
            aria-controls={isOpen ? PANEL_ID : undefined}
            aria-label="Ask Artificial Ian, an AI, about Ian’s work"
            className={`${styles.blob} pointer-events-auto size-[56px] cursor-pointer overflow-hidden border-[3px] border-night-accent bg-night-2 transition-transform duration-short ease-out hover:scale-[1.06] focus-visible:outline-offset-4 active:scale-[0.97] sm:size-[72px]`}
          >
            <Image
              src={portrait}
              alt=""
              sizes="72px"
              className="size-full object-cover"
            />
          </button>
        </div>
      </div>
    </>
  );
}
