import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { TagChip } from "./tag-chip";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block overflow-hidden rounded-xl border border-line bg-surface transition hover:border-accent"
    >
      <Image
        src={project.image}
        alt=""
        width={800}
        height={450}
        className="aspect-video w-full border-b border-line object-cover"
      />
      <div className="p-6">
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
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {project.tagline}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted">{project.year}</span>
          {project.tags.map((tag) => (
            <TagChip key={tag}>{tag}</TagChip>
          ))}
        </div>
      </div>
    </Link>
  );
}