import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { TagChip } from "./tag-chip";
import { CaseStudyHeroImage } from "./case-study-hero-image";
import AnimatedContent from "./react-bits/AnimatedContent";

/** Shared hero intro for case-study pages; everything below it is per-page. */
export function ProjectHero({
  title,
  tagline,
  year,
  role,
  tags,
  image,
  imageAlt,
}: {
  title: string;
  tagline: string;
  year: string;
  role: string;
  tags: string[];
  image: string;
  imageAlt: string;
}) {
  return (
    <header className="mt-6">
      <AnimatedContent distance={28} duration={0.85} ease="power2.out" stagger={0.12} trigger="mount" replayOnRevisit once>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-ink"
        >
          <ArrowLeftIcon aria-hidden size={16} /> Back
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-muted">{year}</span>
          {tags.map((tag) => (
            <TagChip key={tag}>{tag}</TagChip>
          ))}
        </div>
        <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{tagline}</p>
        <p className="mt-2 font-mono text-sm text-muted">Role: {role}</p>
        <CaseStudyHeroImage
          src={image}
          alt={imageAlt}
          width={800}
          height={450}
          className="mt-8"
        />
      </AnimatedContent>
    </header>
  );
}
