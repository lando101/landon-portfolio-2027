import { cookies } from "next/headers";
import { timingSafeEqual } from "node:crypto";
import { UNLOCK_COOKIE } from "@/lib/auth";
import { findProjectByPath } from "@/content/projects";

function safeEquals(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export async function POST(request: Request) {
  const expectedPassword = process.env.PORTFOLIO_PASSWORD;
  const sessionToken = process.env.PORTFOLIO_SESSION_TOKEN;

  const form = await request.formData();
  const password = String(form.get("password") ?? "");
  const rawNext = String(form.get("next") ?? "/");
  // Only allow redirects back into project pages (no open redirects).
  const next = findProjectByPath(rawNext) ? rawNext : "/#work";

  if (!expectedPassword || !sessionToken || !/^\d{6}$/.test(password) || !safeEquals(password, expectedPassword)) {
    return Response.json(
      { ok: false, error: "Incorrect passcode. Try again." },
      { status: 401 }
    );
  }

  const jar = await cookies();
  jar.set(UNLOCK_COOKIE, sessionToken, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days
    secure: process.env.NODE_ENV === "production",
  });

  return Response.json({ ok: true, next });
}

export async function DELETE() {
  const jar = await cookies();
  const cleared = jar.has(UNLOCK_COOKIE);

  if (cleared) jar.delete(UNLOCK_COOKIE);

  return Response.json({ cleared });
}
