"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print rounded-lg border border-line bg-surface px-5 py-2.5 font-medium transition hover:border-accent"
    >
      Print / Save as PDF
    </button>
  );
}