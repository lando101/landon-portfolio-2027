import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { getProject } from "@/content/projects";
import { isUnlocked } from "@/lib/auth";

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

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16">
      <Link href="/" className="text-sm text-muted transition hover:text-ink">
        ← Back home
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <span>{project.year}</span>
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-surface px-2.5 py-1 border border-line">
              {tag}
            </span>
          ))}
        </div>
        <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{project.tagline}</p>
        <p className="mt-2 text-sm text-muted">Role: {project.role}</p>
      </header>

      <div className="mt-12 flex flex-col gap-10">
        {project.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-2xl font-bold tracking-tight">{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}