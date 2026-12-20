"use client";

import { openChat } from "@/lib/artificial-ian/chat";

/** Opens the chat from the middle of a sentence. */
export function OpenChatLink({ children }: { children: string }) {
  return (
    // The padding makes a 44px target, and the margin keeps it from spreading the lines.
    <button
      type="button"
      onClick={openChat}
      className="my-[calc(-1*var(--space-sm))] cursor-pointer py-sm text-night-ink underline underline-offset-[0.2em] transition-colors duration-short ease-out hover:text-night-accent active:text-night-muted"
    >
      {children}
    </button>
  );
}
