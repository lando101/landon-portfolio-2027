"use client";

import { useState } from "react";

export function UnlockForm({ next }: { next: string }) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    const body = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/unlock", {
        method: "POST",
        body,
        headers: { accept: "application/json" },
      });
      const data = await response.json();
      if (data.ok) {
        window.location.assign(data.next);
        return;
      }
      setError(data.error ?? "Something went wrong. Try again.");
      setPending(false);
    } catch {
      setError("Could not reach the server. Try again.");
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-6"
    >
      <input type="hidden" name="next" value={next} />
      <label className="flex flex-col gap-2 text-sm font-medium" htmlFor="password">
        Password
        <input
          id="password"
          type="password"
          name="password"
          required
          autoFocus
          aria-describedby={error ? "password-error" : undefined}
          className="rounded-lg border border-line bg-paper px-3 py-2 transition focus:border-accent"
        />
      </label>
      {error && (
        <p id="password-error" role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-accent px-4 py-2 font-medium text-white transition hover:bg-accent-dark disabled:opacity-60"
      >
        {pending ? "Unlocking…" : "Unlock"}
      </button>
    </form>
  );
}