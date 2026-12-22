import { connection } from "next/server";
import { forgetOldQuestions } from "@/lib/artificial-ian/questions";

// Runs daily, set in vercel.json. It also keeps the free Supabase project from
// pausing, which happens after a week without use. It takes no input and only
// clears text that is already due to go, so it is safe for anyone to call.
export async function GET() {
  await connection();
  const ok = await forgetOldQuestions();
  return Response.json({ ok }, { status: ok ? 200 : 503 });
}
