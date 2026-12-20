import { useSyncExternalStore } from "react";
import type { Answer, AnswerEvent, ChatMessage } from "@/lib/artificial-ian/answer";

// The conversation lives outside React, so a button on any page can ask a
// question and the panel in the layout shows it.

export type Question = { role: "user"; text: string };
export type Reply = { role: "assistant" } & Answer;
export type Message = Question | Reply;

type Chat = {
  isOpen: boolean;
  messages: Message[];
  /** The answer so far. Null when nothing is being answered. */
  writing: string | null;
  failure: "busy" | "failed" | null;
  /** Where the welcome film is, while it is on screen. */
  film: "playing" | "ending" | null;
};

const STORAGE_KEY = "artificial-ian";
const MAX_STORED = 40;

const initial: Chat = {
  isOpen: false,
  messages: [],
  writing: null,
  failure: null,
  film: null,
};

let chat: Chat | undefined;
let request: AbortController | null = null;
const listeners = new Set<() => void>();

function isMessage(value: unknown): value is Message {
  const { role, text } = (value ?? {}) as Partial<Message>;
  return (role === "user" || role === "assistant") && typeof text === "string";
}

// Storage can be blocked or hold something else, so every use is guarded.
function load(): Message[] {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(saved) ? saved.filter(isMessage) : [];
  } catch {
    return [];
  }
}

function save(messages: Message[]) {
  try {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(messages.slice(-MAX_STORED)),
    );
  } catch {}
}

function getChat() {
  chat ??= { ...initial, messages: load() };
  return chat;
}

function update(change: Partial<Chat>) {
  chat = { ...getChat(), ...change };
  if (change.messages) save(change.messages);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useChat() {
  return useSyncExternalStore(subscribe, getChat, () => initial);
}

export function openChat() {
  update({ isOpen: true });
}

export function closeChat() {
  update({ isOpen: false });
}

export function setFilm(film: Chat["film"]) {
  if (getChat().film !== film) update({ film });
}

/** Opens the chat and asks a question in it. */
export function ask(question: string) {
  const text = question.trim();
  if (!text) return;

  const { messages, writing } = getChat();
  const last = messages.at(-1);
  if (writing !== null && last?.text === text) {
    // A second click on the same button.
    openChat();
    return;
  }

  update({ isOpen: true, messages: [...messages, { role: "user", text }] });
  void answer();
}

/** Answers the last question, again if it failed. */
export async function answer() {
  request?.abort();
  const controller = new AbortController();
  request = controller;
  update({ writing: "", failure: null });

  try {
    const reply = await fetchAnswer(getChat().messages, controller.signal);
    update({
      writing: null,
      messages: [...getChat().messages, { role: "assistant", ...reply }],
    });
  } catch (error) {
    // Another question took over.
    if (controller.signal.aborted) return;
    update({
      writing: null,
      failure: error instanceof BusyError ? "busy" : "failed",
    });
  }
}

class BusyError extends Error {}

async function fetchAnswer(messages: Message[], signal: AbortSignal) {
  const response = await fetch("/api/artificial-ian", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      messages: messages.map(
        ({ role, text }): ChatMessage => ({ role, content: text }),
      ),
    }),
    signal,
  });
  if (response.status === 429) throw new BusyError();
  if (!response.ok || !response.body) throw new Error(`${response.status}`);

  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let unread = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) throw new Error("The answer stopped early");
    const lines = (unread + value).split("\n");
    unread = lines.pop() ?? "";

    for (const line of lines) {
      const event = JSON.parse(line) as AnswerEvent;
      signal.throwIfAborted();
      if (event.type === "error") throw new Error("No answer");
      if (event.type === "done") return event.answer;
      update({ writing: (getChat().writing ?? "") + event.text });
    }
  }
}
