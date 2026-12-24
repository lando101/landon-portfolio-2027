import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-6 py-24">
      <h1 className="text-4xl font-bold tracking-tight">
        Page not found
      </h1>
      <p className="leading-relaxed text-muted">
        The link may be out of date. You can find my latest projects on the homepage.
      </p>
      <Link
        href="/#work"
        className="mt-2 inline-block rounded-lg bg-accent px-5 py-2.5 font-medium text-white transition hover:bg-accent-dark"
      >
        See selected work
      </Link>
    </div>
  );
}