import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Protected project",
};

// Renders at request time: reads searchParams for the error/redirect state.
export const instant = false;

type SearchParams = {
  next?: string;
  error?: string;
};

export default async function UnlockPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const { next, error } = await searchParams;
  const target = next?.startsWith("/projects/") ? next : "/";

  return (
    <div className="mx-auto flex max-w-md flex-col gap-6 px-6 py-24">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          This project is protected
        </h1>
        <p className="mt-3 text-muted">
          Enter the portfolio password to view this case study.
        </p>
      </div>

      <form
        method="post"
        action="/api/unlock"
        className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-6"
      >
        <input type="hidden" name="next" value={target} />
        <label className="flex flex-col gap-2 text-sm font-medium">
          Password
          <input
            type="password"
            name="password"
            required
            autoFocus
            className="rounded-lg border border-line bg-paper px-3 py-2 outline-none focus:border-accent"
          />
        </label>
        {error && (
          <p className="text-sm text-red-700">
            Incorrect password. Please try again.
          </p>
        )}
        <button
          type="submit"
          className="rounded-lg bg-accent px-4 py-2 font-medium text-white transition hover:bg-accent-dark"
        >
          Unlock
        </button>
      </form>
    </div>
  );
}