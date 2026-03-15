import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

type RateLimitResult = {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
};

const useUpstash =
  !!process.env.UPSTASH_REDIS_REST_URL && !!process.env.UPSTASH_REDIS_REST_TOKEN;

const upstashLimiter = useUpstash
  ? new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(5, "10 m"),
      analytics: true,
      prefix: "service-request",
    })
  : null;

const memoryStore = new Map<string, { count: number; resetAt: number }>();

export async function checkRateLimit(identifier: string): Promise<RateLimitResult> {
  if (upstashLimiter) {
    const result = await upstashLimiter.limit(identifier);

    return {
      success: result.success,
      limit: result.limit,
      remaining: result.remaining,
      reset: result.reset,
    };
  }

  const now = Date.now();
  const current = memoryStore.get(identifier);

  if (!current || current.resetAt < now) {
    const resetAt = now + 10 * 60 * 1000;
    memoryStore.set(identifier, { count: 1, resetAt });

    return {
      success: true,
      limit: 5,
      remaining: 4,
      reset: resetAt,
    };
  }

  const nextCount = current.count + 1;
  memoryStore.set(identifier, { count: nextCount, resetAt: current.resetAt });

  return {
    success: nextCount <= 5,
    limit: 5,
    remaining: Math.max(0, 5 - nextCount),
    reset: current.resetAt,
  };
}
