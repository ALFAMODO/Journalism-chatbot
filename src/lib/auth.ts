import { createHmac, timingSafeEqual } from "node:crypto";

export const AUTH_COOKIE_NAME = "pari_assistant_session";
export const AUTH_MAX_AGE_SECONDS = 12 * 60 * 60;

function getAuthSecret() {
  return process.env.PARI_ASSISTANT_AUTH_SECRET || process.env.PARI_ASSISTANT_PASSWORD || "";
}

function sign(value: string) {
  const secret = getAuthSecret();
  if (!secret) return "";

  return createHmac("sha256", secret).update(value).digest("base64url");
}

function safeEqual(first: string, second: string) {
  const firstBuffer = Buffer.from(first);
  const secondBuffer = Buffer.from(second);

  if (firstBuffer.length !== secondBuffer.length) return false;

  return timingSafeEqual(firstBuffer, secondBuffer);
}

export function hasAuthPassword() {
  return !!process.env.PARI_ASSISTANT_PASSWORD;
}

export function isValidPassword(password: string) {
  const expected = process.env.PARI_ASSISTANT_PASSWORD;
  if (!expected) return false;

  return safeEqual(password, expected);
}

export function createAuthToken() {
  const expiresAt = Date.now() + AUTH_MAX_AGE_SECONDS * 1000;
  const payload = String(expiresAt);
  const signature = sign(payload);

  return `${payload}.${signature}`;
}

export function isValidAuthToken(token: string | undefined) {
  if (!token) return false;

  const [expiresAt, signature] = token.split(".");
  if (!expiresAt || !signature) return false;
  if (Number(expiresAt) <= Date.now()) return false;

  const expectedSignature = sign(expiresAt);
  if (!expectedSignature) return false;

  return safeEqual(signature, expectedSignature);
}

export function getAuthTokenFromRequest(request: Request) {
  const cookieHeader = request.headers.get("cookie");
  if (!cookieHeader) return undefined;

  const cookies = cookieHeader.split(";").map((cookie) => cookie.trim());
  const authCookie = cookies.find((cookie) => cookie.startsWith(`${AUTH_COOKIE_NAME}=`));

  return authCookie?.slice(AUTH_COOKIE_NAME.length + 1);
}

export function isRequestAuthorized(request: Request) {
  return isValidAuthToken(getAuthTokenFromRequest(request));
}
