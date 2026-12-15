import { cookies } from "next/headers";
import { timingSafeEqual } from "node:crypto";
import { UNLOCK_COOKIE } from "@/lib/auth";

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
  const next = rawNext.startsWith("/projects/") ? rawNext : "/";

  if (!expectedPassword || !sessionToken || !safeEquals(password, expectedPassword)) {
    return new Response(null, {
      status: 303,
      headers: {
        Location: `/unlock?error=1&next=${encodeURIComponent(next)}`,
      },
    });
  }

  const jar = await cookies();
  jar.set(UNLOCK_COOKIE, sessionToken, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days
    secure: process.env.NODE_ENV === "production",
  });

  return new Response(null, {
    status: 303,
    headers: { Location: next },
  });
}