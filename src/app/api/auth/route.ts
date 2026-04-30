import { NextResponse } from "next/server";

import {
  AUTH_COOKIE_NAME,
  AUTH_MAX_AGE_SECONDS,
  createAuthToken,
  hasAuthPassword,
  isRequestAuthorized,
  isValidPassword,
} from "@/lib/auth";

export const runtime = "nodejs";

export async function GET(request: Request) {
  return NextResponse.json({ authorized: isRequestAuthorized(request) });
}

export async function POST(request: Request) {
  if (!hasAuthPassword()) {
    return NextResponse.json(
      { error: "Missing PARI_ASSISTANT_PASSWORD. Add it to .env.local and restart the dev server." },
      { status: 500 },
    );
  }

  const body = (await request.json()) as { password?: unknown };
  const password = typeof body.password === "string" ? body.password : "";

  if (!isValidPassword(password)) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const response = NextResponse.json({ authorized: true });
  response.cookies.set({
    name: AUTH_COOKIE_NAME,
    value: createAuthToken(),
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: AUTH_MAX_AGE_SECONDS,
  });

  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ authorized: false });
  response.cookies.set({
    name: AUTH_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  return response;
}
