import { createHash } from 'node:crypto';

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

export interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
  storeKey: string;
}

interface RateLimitStore {
  data: Map<string, number[]>;
  lastCleanup: number;
}

const CLEANUP_INTERVAL_MS = 5 * 60 * 1000;

function getStore(key: string): RateLimitStore {
  const globalObj = globalThis as Record<string, unknown>;
  if (!globalObj[key]) {
    globalObj[key] = { data: new Map<string, number[]>(), lastCleanup: Date.now() };
  }
  return globalObj[key] as RateLimitStore;
}

function cleanupStore(store: RateLimitStore, windowMs: number): void {
  const now = Date.now();
  if (now - store.lastCleanup < CLEANUP_INTERVAL_MS) {
    return;
  }
  const cutoff = now - windowMs * 2;
  for (const [key, timestamps] of store.data.entries()) {
    const recent = timestamps.filter((ts) => ts >= cutoff);
    if (recent.length === 0) {
      store.data.delete(key);
    } else {
      store.data.set(key, recent);
    }
  }
  store.lastCleanup = now;
}

function extractIpFromRequest(request: Request): string {
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const firstIp = forwardedFor.split(',')[0]?.trim();
    if (firstIp && isValidIp(firstIp)) {
      return firstIp;
    }
  }
  const realIp = request.headers.get('x-real-ip');
  if (realIp && isValidIp(realIp)) {
    return realIp;
  }
  return 'unknown';
}

function isValidIp(ip: string): boolean {
  const ipv4Pattern = /^(\d{1,3}\.){3}\d{1,3}$/;
  const ipv6Pattern = /^([0-9a-fA-F]{0,4}:){2,7}[0-9a-fA-F]{0,4}$/;
  if (ipv4Pattern.test(ip)) {
    const parts = ip.split('.').map(Number);
    return parts.every((part) => part >= 0 && part <= 255);
  }
  if (ipv6Pattern.test(ip)) {
    return true;
  }
  return false;
}

export function getRequesterIp(request: Request): string {
  return extractIpFromRequest(request);
}

export function getRequesterKey(request: Request): string {
  const ip = extractIpFromRequest(request);
  const ua = (request.headers.get('user-agent') || '').substring(0, 128);
  const digest = createHash('sha256')
    .update(`${ip}\n${ua}`)
    .digest('hex')
    .slice(0, 32);
  return `rk_${digest}`;
}

export function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get('origin');
  const referer = request.headers.get('referer');

  if (!origin && !referer) {
    return false;
  }

  try {
    const requestOrigin = origin || new URL(referer!).origin;
    const urlOrigin = new URL(request.url).origin;
    return requestOrigin === urlOrigin;
  } catch {
    return false;
  }
}

export function jsonResponse(
  status: number,
  body: Record<string, unknown>,
  extraHeaders?: Record<string, string>,
): Response {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders,
  };
  return new Response(JSON.stringify(body), { status, headers });
}

export function createRequestId(): string {
  return globalThis.crypto?.randomUUID?.() || `req-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export async function readWithSizeLimit(request: Request, maxBytes: number): Promise<string> {
  const reader = request.body?.getReader();
  if (!reader) return '';

  let result = '';
  let totalBytes = 0;
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    totalBytes += value.length;
    if (totalBytes > maxBytes) {
      throw new Error(`Request body exceeds maximum size of ${maxBytes} bytes`);
    }
    result += decoder.decode(value, { stream: true });
  }
  return result;
}

export async function readBytesWithSizeLimit(request: Request, maxBytes: number): Promise<Uint8Array> {
  const reader = request.body?.getReader();
  if (!reader) return new Uint8Array();

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    totalBytes += value.length;
    if (totalBytes > maxBytes) {
      throw new Error(`Request body exceeds maximum size of ${maxBytes} bytes`);
    }
    chunks.push(value);
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.length;
  }
  return body;
}

export function hasAcceptableContentLength(request: Request, maxBytes: number): boolean {
  const contentLength = request.headers.get('content-length');
  if (!contentLength) {
    return true;
  }

  const parsed = Number(contentLength);
  return Number.isInteger(parsed) && parsed >= 0 && parsed <= maxBytes;
}

export async function checkRateLimit(
  requesterKey: string,
  config: RateLimitConfig,
): Promise<RateLimitResult> {
  const now = Date.now();
  const windowSeconds = Math.ceil(config.windowMs / 1000);

  // If Upstash variables are present, prefer Redis-backed rate limiting
  try {
    const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
    const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;
    if (upstashUrl && upstashToken) {
      const globalObj = globalThis as any;
      if (!globalObj.__upstashRedis) {
        const { Redis } = await import('@upstash/redis');
        globalObj.__upstashRedis = new Redis({ url: upstashUrl, token: upstashToken });
      }
      const redis = globalObj.__upstashRedis as any;
      const key = `${config.storeKey}:${requesterKey}`;
      const current = Number(await redis.incr(key));
      if (current === 1) {
        // set expiry only on first increment
        await redis.expire(key, windowSeconds);
      }
      const ttl = Number(await redis.ttl(key));
      const resetAt = Date.now() + (ttl > 0 ? ttl * 1000 : config.windowMs);
      const allowed = current <= config.maxRequests;
      const remaining = Math.max(0, config.maxRequests - current);
      return { allowed, remaining, resetAt };
    }
  } catch (err) {
    // If any error occurs with Redis, fall back to in-memory store below
    try {
      logApiEvent('/rate-limit', 'warn', 'Upstash Redis error, falling back to in-memory store', { error: String(err) });
    } catch {
      // best-effort logging
      console.warn('Upstash Redis error, falling back to in-memory store', err);
    }
  }

  // In-memory fallback (suitable for single-instance or dev)
  const store = getStore(config.storeKey);
  const windowStart = now - config.windowMs;
  const attempts = (store.data.get(requesterKey) ?? []).filter((timestamp) => timestamp >= windowStart);

  const resetAt = attempts.length > 0 ? attempts[0] + config.windowMs : now + config.windowMs;

  if (attempts.length >= config.maxRequests) {
    store.data.set(requesterKey, attempts);
    cleanupStore(store, config.windowMs);
    return { allowed: false, remaining: 0, resetAt };
  }

  attempts.push(now);
  store.data.set(requesterKey, attempts);
  cleanupStore(store, config.windowMs);
  return { allowed: true, remaining: config.maxRequests - attempts.length, resetAt };
}

export function sanitizeErrorForClient(error: unknown): string {
  if (error instanceof Error && error.message) {
    const safeMessages = ['timeout', 'network', 'unavailable', 'rejected'];
    const msg = error.message.toLowerCase();
    if (safeMessages.some((safe) => msg.includes(safe))) {
      return 'Service unavailable. Please try again later.';
    }
  }
  return 'An unexpected error occurred. Please try again later.';
}

export function logApiEvent(
  route: string,
  level: 'info' | 'warn' | 'error',
  message: string,
  context?: Record<string, unknown>,
  requestId?: string,
): void {
  const timestamp = new Date().toISOString();
  const entry = {
    timestamp,
    route,
    level,
    message,
    ...(requestId ? { requestId } : {}),
    ...(context ? { context } : {}),
  };

  switch (level) {
    case 'error':
      console.error(JSON.stringify(entry));
      break;
    case 'warn':
      console.warn(JSON.stringify(entry));
      break;
    default:
      console.log(JSON.stringify(entry));
  }
}

export const emailPattern = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

export function validateWebhookUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:') {
      return false;
    }
    const hostname = parsed.hostname.toLowerCase();
    const normalized = hostname.replace(/^\[|\]$/g, '');
    const isIpv6Literal = normalized.includes(':');

    if (
      normalized === 'localhost' ||
      normalized === '0.0.0.0' ||
      normalized.startsWith('127.') ||
      normalized.startsWith('10.') ||
      normalized.startsWith('192.168.') ||
      normalized.startsWith('169.254.') ||
      normalized === '::1' ||
      normalized === '0:0:0:0:0:0:0:1' ||
      (isIpv6Literal && normalized.toLowerCase().startsWith('fc')) ||
      (isIpv6Literal && normalized.toLowerCase().startsWith('fd')) ||
      (isIpv6Literal && normalized.toLowerCase().startsWith('fe80:'))
    ) {
      return false;
    }

    if (normalized.startsWith('172.')) {
      const parts = normalized.split('.');
      const second = Number(parts[1]);
      if (!Number.isNaN(second) && second >= 16 && second <= 31) {
        return false;
      }
    }
    return true;
  } catch {
    return false;
  }
}
