import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { projects, getProject } from "@/content/projects";
import { isUnlocked } from "@/lib/auth";
import { TagChip } from "@/components/tag-chip";
import { ContactCta } from "@/components/contact-cta";

// Renders at request time: protected projects read the unlock cookie.
export const instant = false;

type Params = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return {
    title: project?.title ?? "Project",
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  if (project.protected && !(await isUnlocked())) {
    redirect(`/unlock?next=${encodeURIComponent(`/projects/${project.slug}`)}`);
  }

  const index = projects.findIndex((p) => p.slug === slug);
  const prev = index > 0 ? projects[index - 1] : undefined;
  const next = index < projects.length - 1 ? projects[index + 1] : undefined;

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16">
      <Link
        href="/#work"
        className="text-sm text-muted transition hover:text-ink"
      >
        ← Back to work
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted">{project.year}</span>
          {project.tags.map((tag) => (
            <TagChip key={tag}>{tag}</TagChip>
          ))}
        </div>
        <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          {project.tagline}
        </p>
        <p className="mt-2 text-sm text-muted">Role: {project.role}</p>
      </header>

      <Image
        src={project.image}
        alt={`Cover artwork for ${project.title}`}
        width={800}
        height={450}
        className="mt-8 aspect-video w-full rounded-xl border border-line object-cover"
      />

      <div className="mt-12 flex flex-col gap-10">
        {project.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-2xl font-bold tracking-tight">
              {section.heading}
            </h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>

      <nav className="mt-14 flex items-center justify-between gap-4 border-t border-line pt-6 text-sm font-medium">
        {prev ? (
          <Link
            href={`/projects/${prev.slug}`}
            className="text-accent transition hover:text-accent-dark"
          >
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="text-accent transition hover:text-accent-dark"
          >
            {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </nav>

      <div className="mt-12">
        <ContactCta
          heading="Like this?"
          body={`If ${project.title} resembles what you're building, I'd love to talk.`}
          subject={`About ${project.title}`}
        />
      </div>
    </div>
  );
}