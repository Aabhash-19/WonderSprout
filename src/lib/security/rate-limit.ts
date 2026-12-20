import crypto from "node:crypto";

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

interface BucketEntry {
  timestamps: number[];
}

const memoryBuckets = new Map<string, BucketEntry>();

export function hashRateLimitKey(rawIdentifier: string, scope: string): string {
  // Hash client IP / phone markers using a process-ephemeral or server salt so raw IPs are never stored.
  const salt = process.env.RATE_LIMIT_SALT || "wondersprout-ephemeral-salt";
  return crypto
    .createHash("sha256")
    .update(`${scope}:${salt}:${rawIdentifier}`)
    .digest("hex")
    .slice(0, 32);
}

async function checkUpstashLimit(
  hashedKey: string,
  maxRequests: number,
  windowSeconds: number
): Promise<RateLimitResult | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  try {
    const key = `ws:rl:${hashedKey}`;
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, windowSeconds, "NX"],
        ["TTL", key],
      ]),
      cache: "no-store",
    });

    if (!res.ok) return null;
    const data = (await res.json()) as Array<{ result?: number }>;
    const count = Number(data[0]?.result ?? 1);
    const ttl = Math.max(1, Number(data[2]?.result ?? windowSeconds));

    if (count > maxRequests) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: ttl,
      };
    }

    return {
      allowed: true,
      remaining: Math.max(0, maxRequests - count),
      retryAfterSeconds: 0,
    };
  } catch {
    return null;
  }
}

export async function checkRateLimit(
  rawIdentifier: string,
  options: { scope: string; maxRequests: number; windowSeconds: number }
): Promise<RateLimitResult> {
  const { scope, maxRequests, windowSeconds } = options;
  const hashedKey = hashRateLimitKey(rawIdentifier, scope);

  const upstashResult = await checkUpstashLimit(
    hashedKey,
    maxRequests,
    windowSeconds
  );
  if (upstashResult) return upstashResult;

  const now = Date.now();
  const windowStart = now - windowSeconds * 1000;
  const existing = memoryBuckets.get(hashedKey);
  const recent = (existing?.timestamps ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= maxRequests) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + windowSeconds * 1000 - now) / 1000)
    );
    memoryBuckets.set(hashedKey, { timestamps: recent });
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  recent.push(now);
  memoryBuckets.set(hashedKey, { timestamps: recent });

  // Prune stale buckets periodically
  if (memoryBuckets.size > 2000) {
    for (const [k, v] of memoryBuckets.entries()) {
      if (v.timestamps.every((ts) => ts <= windowStart)) {
        memoryBuckets.delete(k);
      }
    }
  }

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - recent.length),
    retryAfterSeconds: 0,
  };
}

export function resetMemoryRateLimiterForTests(): void {
  memoryBuckets.clear();
}
