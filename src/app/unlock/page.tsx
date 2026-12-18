import type { Metadata } from "next";
import { UnlockForm } from "@/components/unlock-form";

export const metadata: Metadata = {
  title: "Protected project",
  robots: { index: false, follow: true },
};

// Renders at request time: reads searchParams for the redirect target.
export const instant = false;

type SearchParams = {
  next?: string;
};

export default async function UnlockPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const { next } = await searchParams;
  const target = next?.startsWith("/projects/") ? next : "/";

  return (
    <div className="mx-auto flex max-w-md flex-col gap-6 px-6 py-24">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          This case study is under NDA
        </h1>
        <p className="mt-3 text-muted">
          Some of my government work isn&apos;t public yet. A password gets you
          in — and if you don&apos;t have one, I&apos;m happy to walk you through
          the project or share a redacted version.
        </p>
      </div>

      <UnlockForm next={target} />

      <p className="text-sm text-muted">
        Don&apos;t have the password?{" "}
        <a
          className="font-medium text-accent transition hover:text-accent-dark"
          href="mailto:hello@landonux.design?subject=Portfolio%20access%20request"
        >
          Request access by email
        </a>
        .
      </p>

      <noscript>
        <p className="text-sm text-muted">
          The unlock form needs JavaScript. Email me and I&apos;ll send the
          password.
        </p>
      </noscript>
    </div>
  );
}
