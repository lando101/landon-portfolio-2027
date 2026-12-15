import { cookies } from "next/headers";

export const UNLOCK_COOKIE = "portfolio_unlocked";

/** Shared secret stored in the cookie after a successful unlock. */
export function getSessionToken(): string | undefined {
  return process.env.PORTFOLIO_SESSION_TOKEN;
}

/** True when the visitor has the unlock cookie matching the session token. */
export async function isUnlocked(): Promise<boolean> {
  const token = getSessionToken();
  if (!token) return false;
  const jar = await cookies();
  return jar.get(UNLOCK_COOKIE)?.value === token;
}