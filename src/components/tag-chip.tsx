import type { ReactNode } from "react";

/** The one tag/metadata chip skin, shared by cards and case-study pages. */
export function TagChip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-paper px-2.5 py-1 text-xs text-muted">
      {children}
    </span>
  );
}