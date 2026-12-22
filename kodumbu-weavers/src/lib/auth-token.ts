import { createHmac, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "kw_admin_session";
const SESSION_MAX_AGE = 60 * 60 * 12; // 12 hours

function secret() {
  const value = process.env.SESSION_SECRET;
  if (!value || value === "change-this-session-secret-before-deploying") {
    if (process.env.NODE_ENV === "production") {
      throw new Error("Set SESSION_SECRET to a unique value before deploying.");
    }
    return "local-development-session-secret";
  }
  return value;
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

export function createSessionToken(userId: number, email: string): string {
  const expires = Math.floor(Date.now() / 1000) + SESSION_MAX_AGE;
  const payload = Buffer.from(JSON.stringify({ userId, email, expires })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token: string | undefined) {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [payload, signature] = parts;
  const expected = sign(payload);
  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (signatureBuffer.length !== expectedBuffer.length) return null;
  if (!timingSafeEqual(signatureBuffer, expectedBuffer)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      userId: unknown;
      email: unknown;
      expires: unknown;
    };
    if (
      typeof parsed.userId !== "number" ||
      typeof parsed.email !== "string" ||
      typeof parsed.expires !== "number" ||
      parsed.expires < Math.floor(Date.now() / 1000)
    ) {
      return null;
    }
    return { userId: parsed.userId, email: parsed.email };
  } catch {
    return null;
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_MAX_AGE,
};
