import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";

/** Shared prev/next footer nav for case-study pages. */
export function ProjectNav({
  prev,
  next,
}: {
  prev?: { slug: string; title: string };
  next?: { slug: string; title: string };
}) {
  if (!prev && !next) return null;

  return (
    <nav className="mt-14 flex items-center justify-between gap-4 border-t border-line pt-6 text-sm font-medium">
      {prev ? (
        <Link
          href={`/projects/${prev.slug}`}
          className="inline-flex items-center gap-1.5 text-accent transition hover:text-accent-dark"
        >
          <ArrowLeftIcon aria-hidden size={16} className="shrink-0" /> {prev.title}
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link
          href={`/projects/${next.slug}`}
          className="inline-flex items-center gap-1.5 text-accent transition hover:text-accent-dark"
        >
          {next.title} <ArrowRightIcon aria-hidden size={16} className="shrink-0" />
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
