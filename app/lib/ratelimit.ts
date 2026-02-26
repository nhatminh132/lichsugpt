// Simple in-memory rate limiter
// For production, consider using Redis or Upstash

interface RateLimitEntry {
  count: number;
  resetTime: number;
  lastRequestTime: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

// Clean up old entries every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore.entries()) {
    if (entry.resetTime < now) {
      rateLimitStore.delete(key);
    }
  }
}, 5 * 60 * 1000);

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
  retryAfter?: number;
  cooldownRemaining?: number;
}

export function rateLimit(identifier: string): RateLimitResult {
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute window
  const maxRequests = 20; // 20 requests per minute
  const cooldownMs = 10 * 1000; // 10 seconds cooldown between requests

  let entry = rateLimitStore.get(identifier);

  // Reset if window has passed
  if (!entry || entry.resetTime < now) {
    entry = {
      count: 0,
      resetTime: now + windowMs,
      lastRequestTime: 0,
    };
    rateLimitStore.set(identifier, entry);
  }

  // Check cooldown (10 seconds between requests)
  const timeSinceLastRequest = now - entry.lastRequestTime;
  if (entry.lastRequestTime > 0 && timeSinceLastRequest < cooldownMs) {
    const cooldownRemaining = Math.ceil((cooldownMs - timeSinceLastRequest) / 1000);
    return {
      success: false,
      limit: maxRequests,
      remaining: Math.max(0, maxRequests - entry.count),
      reset: entry.resetTime,
      retryAfter: cooldownRemaining,
      cooldownRemaining,
    };
  }

  // Check rate limit (20 per minute)
  if (entry.count >= maxRequests) {
    const retryAfter = Math.ceil((entry.resetTime - now) / 1000);
    return {
      success: false,
      limit: maxRequests,
      remaining: 0,
      reset: entry.resetTime,
      retryAfter,
    };
  }

  // Allow request
  entry.count++;
  entry.lastRequestTime = now;
  rateLimitStore.set(identifier, entry);

  return {
    success: true,
    limit: maxRequests,
    remaining: maxRequests - entry.count,
    reset: entry.resetTime,
  };
}

// Get client identifier (IP or fallback)
export function getClientIdentifier(request: Request): string {
  // Try to get real IP from headers (works with most proxies/CDNs)
  const forwarded = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  const cfConnectingIp = request.headers.get('cf-connecting-ip'); // Cloudflare
  
  const ip = cfConnectingIp || realIp || forwarded?.split(',')[0] || 'unknown';
  
  return ip.trim();
}
