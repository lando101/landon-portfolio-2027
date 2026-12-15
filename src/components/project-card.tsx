import Link from "next/link";
import type { Project } from "@/content/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group rounded-xl border border-line bg-surface p-6 transition hover:border-accent"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-bold transition group-hover:text-accent">
          {project.title}
        </h3>
        {project.protected && (
          <span className="shrink-0 rounded-full border border-line px-2.5 py-1 text-xs text-muted">
            Password protected
          </span>
        )}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.tagline}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted">
        <span>{project.year}</span>
        {project.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-paper px-2.5 py-1">
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}