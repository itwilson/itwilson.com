// What the chat panel and /api/artificial-ian say to each other.

export type ChatMessage = { role: "user" | "assistant"; content: string };

export type Answer = {
  text: string;
  /** Show the "Say hello" button, which goes to /contact. */
  cta?: boolean;
  link?: "resume" | "work" | { href: string; label: string };
};

/**
 * The reply is one JSON event per line. `text` events add to the answer as it
 * is written. `done` carries the finished answer, which replaces that text.
 */
export type AnswerEvent =
  | { type: "text"; text: string }
  | { type: "done"; answer: Answer }
  | { type: "error" };

export const MAX_QUESTION_LENGTH = 500;
const MAX_MESSAGES = 10;
const MAX_REPLY_LENGTH = 2000;

/** Keeps the latest messages, so a long conversation can't run up the cost. */
export function parseMessages(input: unknown): ChatMessage[] | null {
  const messages = (input as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages)) return null;

  const parsed: ChatMessage[] = [];
  for (const message of messages.slice(-MAX_MESSAGES)) {
    const { role, content } = (message ?? {}) as Partial<ChatMessage>;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") {
      return null;
    }
    const text = content.trim();
    if (role === "user" && text.length > MAX_QUESTION_LENGTH) return null;
    if (text) parsed.push({ role, content: text.slice(0, MAX_REPLY_LENGTH) });
  }

  if (parsed.at(-1)?.role !== "user") return null;
  return parsed.slice(parsed.findIndex(({ role }) => role === "user"));
}
