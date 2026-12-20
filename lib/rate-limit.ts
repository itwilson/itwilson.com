import "server-only";

/**
 * Counts requests per IP address in memory, so the count is per server
 * instance. It slows down repeat senders; BotID does the real filtering.
 */
export function createRateLimit({ windowMs, max }: { windowMs: number; max: number }) {
  const recentByIp = new Map<string, number[]>();

  return function isRateLimited(request: Request) {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
    const now = Date.now();
    for (const [key, times] of recentByIp) {
      if (now - times[times.length - 1] > windowMs) recentByIp.delete(key);
    }
    const recent = (recentByIp.get(ip) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= max) return true;
    recentByIp.set(ip, [...recent, now]);
    return false;
  };
}
