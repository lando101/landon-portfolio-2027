import { cookies } from "next/headers";
import { caseStudyPasscodesEnabled } from "@/content/projects";

export const UNLOCK_COOKIE = "portfolio_unlocked";

/** Shared secret stored in the cookie after a successful unlock. */
export function getSessionToken(): string | undefined {
  return process.env.PORTFOLIO_SESSION_TOKEN;
}

/** True when passcodes are disabled or the visitor has a valid unlock cookie. */
export async function isUnlocked(): Promise<boolean> {
  if (!caseStudyPasscodesEnabled) return true;
  const token = getSessionToken();
  if (!token) return false;
  const jar = await cookies();
  return jar.get(UNLOCK_COOKIE)?.value === token;
}
