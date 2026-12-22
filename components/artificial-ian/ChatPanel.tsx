"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { MAX_QUESTION_LENGTH, type Answer } from "@/lib/artificial-ian/answer";
import { answer, ask, closeChat, useChat } from "@/lib/artificial-ian/chat";
import portrait from "@/public/ian/low-poly.jpg";
import styles from "./ArtificialIan.module.css";

const greeting =
  "Hi, I’m Artificial Ian, an AI that knows Ian’s work. Ask how he works, what he’s building, or about any project.";

const suggestions = {
  home: [
    "What does Ian do?",
    "How does he work?",
    "What is he building now?",
    "Is he open to new work?",
  ],
  work: [
    "Tell me about Cobrowsing experience",
    "Tell me about Arcs",
    "Tell me about Nucleon",
  ],
  resume: ["What does Ian do?", "Tell me about Fjord", "Tell me about dscout"],
  contact: ["What does Ian do?", "Is he open to new work?", "How does he work?"],
};

function getSuggestions(pathname: string) {
  const section = pathname.split("/")[1];
  return section === "work" || section === "resume" || section === "contact"
    ? suggestions[section]
    : suggestions.home;
}

export function ChatPanel({ id, onClose }: { id: string; onClose: () => void }) {
  const { messages, writing, failure } = useChat();
  const pathname = usePathname();
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => inputRef.current?.focus(), []);

  function send(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    ask(draft);
    setDraft("");
  }

  return (
    <section
      id={id}
      aria-label="Artificial Ian, an AI that answers questions about Ian’s work"
      className="pointer-events-auto flex max-h-[72vh] w-full flex-col overflow-y-auto border-2 border-night-3 bg-night-deep shadow-[6px_6px_0_var(--night-accent)] sm:max-h-[min(560px,70vh)] sm:w-[24rem]"
    >
      <header className="flex items-center gap-sm border-b border-night-3 py-sm pr-sm pl-md">
        <Image
          src={portrait}
          alt=""
          sizes="36px"
          className="size-[36px] object-cover"
        />
        <div className="min-w-0 flex-1">
          <p className="font-display leading-[1.1] font-bold tracking-[0.02em] uppercase">
            <span className="text-night-accent">A</span>rtificial{" "}
            <span className="text-night-accent">I</span>an
          </p>
          <p className="text-xs text-night-muted">
            An AI that knows Ian’s work. It isn’t Ian, and it can be wrong.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close the chat"
          className="grid size-[44px] cursor-pointer place-items-center transition-colors duration-short ease-out hover:bg-night-2 focus-visible:-outline-offset-2 active:bg-night-3"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            strokeWidth="2.5"
            className="size-[18px] fill-none stroke-current"
          >
            <path d="M5 5 L19 19 M19 5 L5 19" />
          </svg>
        </button>
      </header>

      {/* A reversed column with one child stays scrolled to the newest message. */}
      <div className="flex min-h-[120px] flex-1 flex-col-reverse overflow-y-auto overscroll-contain">
        <ol aria-live="polite" className="flex flex-col gap-sm p-md">
          <Bubble>{greeting}</Bubble>
          {messages.map((message, i) =>
            message.role === "user" ? (
              <li
                key={i}
                className="max-w-[88%] self-end bg-night-accent px-md py-sm text-sm leading-[1.5] break-words text-ink"
              >
                {message.text}
              </li>
            ) : (
              <Bubble key={i}>
                {message.text}
                <NextSteps answer={message} />
              </Bubble>
            ),
          )}
          {writing === "" && (
            <Bubble key="thinking">
              <span className="sr-only">Thinking</span>
              <span aria-hidden="true" className={styles.thinking}>
                <i />
                <i />
                <i />
              </span>
            </Bubble>
          )}
          {/* Hidden from screen readers, which read the finished answer instead. */}
          {writing && (
            <Bubble key="writing" isHidden>
              {writing}
            </Bubble>
          )}
          {failure && (
            <Bubble key="failure">
              {failure === "busy"
                ? "That’s all the questions I can take for now. Give me a few minutes, or say hello to Ian."
                : "I couldn’t answer that just now."}
              {failure === "busy" ? (
                <SayHello />
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    // The button is about to go, so keep focus in the panel.
                    inputRef.current?.focus();
                    void answer();
                  }}
                  className="btn btn--ghost mt-sm flex min-h-[44px]"
                >
                  Try again
                </button>
              )}
            </Bubble>
          )}
        </ol>
      </div>

      {/* Once a conversation starts, its answers need the room. */}
      {messages.length === 0 && (
        <div
          role="group"
          aria-label="Suggested questions"
          className="flex flex-wrap gap-xs px-md pb-sm"
        >
          {getSuggestions(pathname).map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => {
                // The suggestions are about to go, so keep focus in the panel.
                inputRef.current?.focus();
                ask(question);
              }}
              className="min-h-[44px] cursor-pointer border border-night-3 px-sm text-sm leading-[1.2] font-medium transition-colors duration-short ease-out hover:border-night-muted hover:bg-night-2 active:bg-night-3"
            >
              {question}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={send}
        className="flex gap-xs border-t border-night-3 px-md pt-sm pb-xs"
      >
        <input
          ref={inputRef}
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          maxLength={MAX_QUESTION_LENGTH}
          placeholder="Ask about Ian’s work"
          aria-label="Ask a question about Ian’s work"
          autoComplete="off"
          enterKeyHint="send"
          className="min-h-[44px] min-w-0 flex-1 border-2 border-night-3 bg-night px-sm leading-[1.2] caret-night-accent transition-colors duration-short ease-out placeholder:text-night-muted hover:border-night-muted focus-visible:outline-offset-0"
        />
        <button type="submit" className="btn btn--primary min-h-[44px]">
          Ask
        </button>
      </form>
      <p className="px-md pb-sm text-xs text-night-muted">
        Questions are saved for 90 days to improve the answers. Please leave out
        personal details.
      </p>
    </section>
  );
}

function Bubble({
  children,
  isHidden,
}: {
  children: ReactNode;
  isHidden?: boolean;
}) {
  return (
    <li
      aria-hidden={isHidden}
      className="max-w-[88%] self-start bg-night-2 px-md py-sm text-sm leading-[1.5] break-words"
    >
      {children}
    </li>
  );
}

const linkText = {
  resume: { href: "/resume", label: "See where Ian learned each step" },
  work: { href: "/work", label: "See the work" },
};

/** Where an answer can lead: a page to read, or a way to reach Ian. */
function NextSteps({ answer: { link, cta } }: { answer: Answer }) {
  const page =
    typeof link === "string"
      ? linkText[link]
      : link && { href: link.href, label: `Read the story of ${link.label}` };

  return (
    <>
      {page && (
        <Link
          href={page.href}
          onClick={closeChat}
          className="flex min-h-[44px] items-center underline hover:text-night-accent active:translate-y-[1px]"
        >
          {page.label}
        </Link>
      )}
      {cta && <SayHello />}
    </>
  );
}

function SayHello() {
  return (
    <Link
      href="/contact"
      onClick={closeChat}
      className="btn btn--primary mt-sm flex min-h-[44px] w-fit"
    >
      Say hello
    </Link>
  );
}
