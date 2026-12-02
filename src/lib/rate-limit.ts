/**
 * Small in-memory rate limiter for public form endpoints.
 *
 * This keeps brute-force and accidental spam down in a single process. In a
 * multi-instance deployment, swap this for a shared store (Redis, Upstash, etc.)
 * so limits apply across instances.
 */
const buckets = new Map<string, { count: number; resetAt: number }>();

const MAX_ENTRIES = 5_000;

function prune(now: number) {
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
}

export function rateLimit(
  key: string,
  { limit = 5, windowMs = 10 * 60 * 1000 }: { limit?: number; windowMs?: number } = {},
): { ok: true; remaining: number } | { ok: false; retryAfter: number } {
  const now = Date.now();

  if (buckets.size > MAX_ENTRIES) prune(now);

  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: limit - 1 };
  }

  if (bucket.count >= limit) {
    return {
      ok: false,
      retryAfter: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }

  bucket.count += 1;
  return { ok: true, remaining: limit - bucket.count };
}

export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") ?? "unknown";
}
