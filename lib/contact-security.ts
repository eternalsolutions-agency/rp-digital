import { createHmac, randomBytes } from "node:crypto";
import { isIP } from "node:net";

export const MAX_BODY_BYTES = 32 * 1024;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_BUCKETS = 4096;
const secret = randomBytes(32);
type Bucket = { count: number; expiresAt: number };
const buckets = new Map<string, Bucket>();

// This is an instance-local safety net, not a distributed/Vercel Firewall quota.
// A random process key prevents storing raw IP or email identifiers in memory.
export function consumeLimit(scope: "ip" | "email", identifier: string, limit: number, now = Date.now()) {
  const key = createHmac("sha256", secret).update(scope).update("\0").update(identifier).digest("hex");
  let bucket = buckets.get(key);
  if (!bucket || bucket.expiresAt <= now) {
    if (buckets.size >= MAX_BUCKETS) {
      for (const [k, item] of buckets) if (item.expiresAt <= now) buckets.delete(k);
      if (buckets.size >= MAX_BUCKETS) return { allowed: false, retryAfter: 60 };
    }
    bucket = { count: 0, expiresAt: now + WINDOW_MS };
    buckets.set(key, bucket);
  }
  if (bucket.count >= limit) return { allowed: false, retryAfter: Math.max(1, Math.ceil((bucket.expiresAt - now) / 1000)) };
  bucket.count++;
  return { allowed: true, retryAfter: 0 };
}

export function clientIdentifier(request: Request) {
  // On Vercel these headers are set by the platform; do not rely on arbitrary
  // client-supplied forwarding headers in other environments.
  if (process.env.VERCEL === "1") {
    const raw = request.headers.get("x-vercel-forwarded-for") || request.headers.get("x-forwarded-for") || "";
    const ip = raw.split(",")[0].trim();
    if (isIP(ip)) return ip;
  }
  return "unavailable";
}

export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || request.headers.get("sec-fetch-site") === "cross-site") return false;
  try {
    const expected = new Set([new URL(request.url).origin]);
    if (process.env.VERCEL === "1") {
      const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
      if (host && /^[a-z0-9.-]+$/i.test(host)) expected.add("https://" + host);
      if (process.env.VERCEL_URL) expected.add("https://" + process.env.VERCEL_URL);
      if (process.env.VERCEL_ENV === "production") {
        expected.add("https://rpdigital.it");
        expected.add("https://www.rpdigital.it");
        expected.add("https://rp-digital.vercel.app");
      }
    }
    return expected.has(origin);
  } catch {
    return false;
  }
}

export class RequestBodyError extends Error {
  readonly status: number;
  constructor(status: number) {
    super("Invalid request body");
    this.status = status;
  }
}

export async function readJson(request: Request): Promise<unknown> {
  const length = request.headers.get("content-length");
  if (length && (!/^\d+$/.test(length) || Number(length) > MAX_BODY_BYTES)) throw new RequestBodyError(413);
  if (!request.body) throw new RequestBodyError(400);
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let json = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new RequestBodyError(413);
      }
      json += decoder.decode(value, { stream: true });
    }
    json += decoder.decode();
    return JSON.parse(json) as unknown;
  } catch (error) {
    if (error instanceof RequestBodyError) throw error;
    throw new RequestBodyError(400);
  } finally {
    reader.releaseLock();
  }
}

const field = (value: unknown, maximum: number, required = false) => {
  if (value == null && !required) return "";
  if (typeof value !== "string" || value.length > maximum || value.includes("\0")) return null;
  const text = value.trim();
  return required && !text ? null : text;
};

export function validateContactPayload(value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const body = value as Record<string, unknown>;
  if (body.privacyAcknowledged !== true || body.trap !== "") return null;
  const name = field(body.name, 120, true);
  const email = field(body.email, 180, true);
  const phone = field(body.phone, 80, true);
  const company = field(body.company, 160);
  const service = field(body.service, 180, true);
  const message = field(body.message, 4000, true);
  if (!name || !email || !phone || company === null || !service || !message) return null;
  if (/[\r\n]/.test(name + email + phone + service + company)) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || (phone.match(/\d/g)?.length ?? 0) < 5) return null;
  const source = body.source === "RIA - rpdigital.it" ? "RIA - rpdigital.it" : "Modulo contatti - rpdigital.it";
  const path: string[] = [];
  if (source === "RIA - rpdigital.it") {
    if (!Array.isArray(body.path) || body.path.length > 10) return null;
    for (const item of body.path) {
      const text = field(item, 180, true);
      if (!text || /[\r\n]/.test(text)) return null;
      path.push(text);
    }
  }
  return { name, email, phone, company, service, message, source, path };
}
