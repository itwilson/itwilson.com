import { Output, streamText } from "ai";
import { checkBotId } from "botid/server";
import { after } from "next/server";
import { z } from "zod";
import {
  parseMessages,
  type Answer,
  type AnswerEvent,
  type ChatMessage,
} from "@/lib/artificial-ian/answer";
import { instructions } from "@/lib/artificial-ian/knowledge";
import {
  pageOf,
  saveQuestion,
  type AskedQuestion,
} from "@/lib/artificial-ian/questions";
import {
  hasContactDetails,
  isForIan,
  noContactDetails,
  settled,
  unsure,
} from "@/lib/artificial-ian/rules";
import { projects } from "@/lib/projects";
import { createRateLimit } from "@/lib/rate-limit";

export const maxDuration = 30;

// Called through Vercel's AI Gateway, which signs in by itself on Vercel.
const MODEL = "anthropic/claude-haiku-5.5";

const isRateLimited = createRateLimit({ windowMs: 10 * 60 * 1000, max: 20 });

const slugs = projects.map(({ slug }) => slug);

// `text` comes first so it can be shown while the rest is still being written.
const replySchema = z.object({
  text: z.string().describe("The reply, in plain sentences without markdown"),
  covered: z.boolean().describe("Whether the notes answer the question"),
  askIan: z.boolean().describe("Whether Ian should answer or follow up himself"),
  link: z.enum(["none", "resume", "work", ...slugs]),
  sources: z
    .array(z.enum(["about", ...slugs]))
    .describe("Ids of the notes the reply used. Empty if none"),
});

type Reply = z.infer<typeof replySchema>;

function toLink(link: Reply["link"]): Answer["link"] {
  if (link === "resume" || link === "work") return link;
  const project = projects.find(({ slug }) => slug === link);
  return project && { href: `/work/${project.slug}`, label: project.title };
}

function toAnswer(reply: Reply, question: string): Answer {
  if (hasContactDetails(reply.text)) return noContactDetails;
  return {
    text: reply.text,
    cta:
      !reply.covered ||
      reply.askIan ||
      reply.sources.length === 0 ||
      isForIan(question),
    link: toLink(reply.link),
  };
}

/** Logs the name and status only: the full error can hold the visitor's question. */
function logError(error: unknown) {
  const { name = "unknown error", statusCode = "" } = (error ?? {}) as {
    name?: string;
    statusCode?: number;
  };
  console.error(`Artificial Ian: ${name} ${statusCode}`.trim());
}

type Outcome = Pick<
  AskedQuestion,
  "answer" | "covered" | "handed_off" | "sources"
>;

/** Streams the answer, and returns how it went for the question log. */
async function* answer(
  messages: ChatMessage[],
  signal: AbortSignal,
): AsyncGenerator<AnswerEvent, Outcome> {
  const question = messages[messages.length - 1].content;

  const result = streamText({
    model: MODEL,
    instructions,
    messages,
    output: Output.object({ schema: replySchema }),
    reasoning: "low",
    maxOutputTokens: 1500,
    abortSignal: signal,
    timeout: 25_000,
    onError: ({ error }) => logError(error),
  });

  let shown = "";
  for await (const partial of result.partialOutputStream) {
    const text = settled(partial.text ?? "");
    if (hasContactDetails(text)) continue;
    if (text.length > shown.length) {
      yield { type: "text", text: text.slice(shown.length) };
      shown = text;
    }
  }

  if ((await result.finishReason) === "content-filter") {
    yield { type: "done", answer: unsure };
    return {
      answer: unsure.text,
      covered: false,
      handed_off: true,
      sources: [],
    };
  }

  const reply = await result.output;
  const final = toAnswer(reply, question);
  yield { type: "done", answer: final };
  return {
    answer: final.text,
    covered: reply.covered,
    handed_off: final.cta === true,
    sources: reply.sources,
  };
}

function fail(status: number) {
  return Response.json({ ok: false }, { status });
}

export async function POST(request: Request) {
  const messages = parseMessages(await request.json().catch(() => null));
  if (!messages) return fail(400);

  const { isBot } = await checkBotId();
  if (isBot) return fail(403);

  if (isRateLimited(request)) return fail(429);

  // Saved once the answer has been sent, so the visitor never waits for it.
  const outcome = Promise.withResolvers<Outcome | "failed" | "left">();
  const question = messages[messages.length - 1].content;
  const page = pageOf(request);
  after(async () => {
    const result = await outcome.promise;
    if (result === "left") return;
    await saveQuestion({
      question,
      page,
      ...(result === "failed"
        ? {
            answer: null,
            covered: null,
            handed_off: false,
            sources: [],
            failed: true,
          }
        : { ...result, failed: false }),
    });
  });

  const encoder = new TextEncoder();
  const cancelled = new AbortController();
  const signal = AbortSignal.any([request.signal, cancelled.signal]);

  const body = new ReadableStream({
    async start(controller) {
      const send = (event: AnswerEvent) =>
        controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
      try {
        const events = answer(messages, signal);
        let next = await events.next();
        while (!next.done) {
          send(next.value);
          next = await events.next();
        }
        outcome.resolve(next.value);
      } catch (error) {
        // The visitor left, so there is no one to tell.
        if (signal.aborted) return outcome.resolve("left");
        outcome.resolve("failed");
        logError(error);
        send({ type: "error" });
      }
      controller.close();
    },
    cancel() {
      cancelled.abort();
    },
  });

  return new Response(body, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
