import { checkBotId } from "botid/server";
import {
  parseMessage,
  stages,
  type ContactFields,
  type ContactPath,
} from "@/lib/contact";
import { createRateLimit } from "@/lib/rate-limit";

const isRateLimited = createRateLimit({ windowMs: 10 * 60 * 1000, max: 5 });

const subjects: Record<ContactPath, string> = {
  idea: "An idea",
  hire: "A role",
  other: "A note",
};

function formatEmail(path: ContactPath, fields: ContactFields) {
  const details = [
    ["Name", fields.name],
    ["Email", fields.email],
    ...(path === "idea"
      ? [["Where it is now", stages.find((s) => s.value === fields.step)?.label]]
      : []),
    ...(path === "hire"
      ? [
          ["Company", fields.company],
          ["Role", fields.role],
        ]
      : []),
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);

  return {
    subject: `${subjects[path]} from ${fields.name.replace(/\s+/g, " ")}`,
    text: `${details.join("\n")}\n\n${fields.body}`,
  };
}

function fail(status: number) {
  return Response.json({ ok: false }, { status });
}

export async function POST(request: Request) {
  const input = await request.json().catch(() => null);
  const message = parseMessage(input);
  if (!message) return fail(400);

  // People never see this field, so only a bot fills it in. Let it think it worked.
  if (input.website) return Response.json({ ok: true });

  const { isBot } = await checkBotId();
  if (isBot) return fail(403);

  if (isRateLimited(request)) return fail(429);

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO) {
    const missing = [
      !RESEND_API_KEY && "RESEND_API_KEY",
      !CONTACT_TO && "CONTACT_TO",
    ].filter(Boolean);
    console.error(`Contact form: missing ${missing.join(" and ")}`);
    return fail(503);
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CONTACT_FROM || "itwilson.com <onboarding@resend.dev>",
        to: CONTACT_TO,
        reply_to: message.fields.email,
        ...formatEmail(message.path, message.fields),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      // Status only: the response or message could hold personal details.
      console.error(`Contact form: Resend returned ${response.status}`);
      return fail(502);
    }
  } catch {
    console.error("Contact form: could not reach Resend");
    return fail(502);
  }

  return Response.json({ ok: true });
}
