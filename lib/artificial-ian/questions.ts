import "server-only";
import { redact } from "@/lib/artificial-ian/rules";

// Saves what visitors ask and what Artificial Ian replies, so Ian can see what
// it gets wrong or can't answer yet.
// The table is in supabase/migrations/.

/** The chat panel tells visitors this number too. */
const DAYS_KEPT = 90;

/** The most the table takes. */
const MAX_ANSWER_LENGTH = 8000;

export type AskedQuestion = {
  question: string;
  /** What the visitor saw. Null if the answer failed. */
  answer: string | null;
  page: string | null;
  /** Null if the answer failed. */
  covered: boolean | null;
  handed_off: boolean;
  sources: string[];
  failed: boolean;
};

/** Never throws: the chat has to work without the database. */
async function send(method: "POST" | "PATCH", filter: string, body: object) {
  const { SUPABASE_URL, SUPABASE_SECRET_KEY } = process.env;
  if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) return false;

  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/artificial_ian_questions${filter}`,
      {
        method,
        headers: {
          apikey: SUPABASE_SECRET_KEY,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(4000),
      },
    );
    // Status only: the response can repeat what was said.
    if (!response.ok) console.error(`Question log: Supabase returned ${response.status}`);
    return response.ok;
  } catch {
    console.error("Question log: could not reach Supabase");
    return false;
  }
}

export function saveQuestion(asked: AskedQuestion) {
  return send("POST", "", {
    ...asked,
    question: redact(asked.question),
    answer: asked.answer && redact(asked.answer).slice(0, MAX_ANSWER_LENGTH),
  });
}

/** Clears the text of old questions and answers, and keeps the rest of the row for trends. */
export function forgetOldQuestions() {
  const cutoff = new Date(Date.now() - DAYS_KEPT * 24 * 60 * 60 * 1000);
  return send(
    "PATCH",
    `?asked_at=lt.${cutoff.toISOString()}&question=not.is.null`,
    { question: null, answer: null },
  );
}

/** The path of the page a request came from, without its query. */
export function pageOf(request: Request) {
  const referer = request.headers.get("referer");
  return referer && URL.canParse(referer)
    ? new URL(referer).pathname.slice(0, 200)
    : null;
}
