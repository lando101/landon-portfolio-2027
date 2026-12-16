import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import styles from "./project-card.module.css";

export function ProjectCard({ project }: { project: Project }) {
  const titleId = `project-${project.slug}-title`;
  const actionId = `project-${project.slug}-action`;
  const noticeId = `project-${project.slug}-notice`;

  return (
    <article>
      <Link
        href={`/projects/${project.slug}`}
        aria-labelledby={`${actionId} ${titleId}`}
        aria-describedby={project.nda ? noticeId : undefined}
        className={`${styles.card} font-funnel`}
      >
        {project.nda && (
          <div className={styles.notice} id={noticeId}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v5m0-8h.01" />
            </svg>
            <div>
              <p>Under Non-Disclosure Agreement</p>
              <p className={styles.noticeDetail}>
                {project.protected
                  ? "A password is required to view this case study."
                  : "Some details are limited to protect client information."}
              </p>
            </div>
          </div>
        )}
        <div className={styles.body}>
          <div className={styles.copy}>
            <div>
              <h3 className={styles.title} id={titleId}>
                {project.title}
                {project.registered && <sup aria-hidden="true">®</sup>}
              </h3>
              <p className={styles.client}>{project.client}</p>
            </div>
            <ul className={styles.tags} role="list" aria-label="Project disciplines">
              {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
            <p className={styles.description}>{project.tagline}</p>
            <span className={styles.cta} id={actionId}>View case study</span>
          </div>
          <div className={styles.cover}>
            <Image
              src={project.image}
              alt=""
              fill
              sizes="(min-width: 1474px) 470px, (min-width: 810px) 320px, (min-width: 460px) 396px, 100vw"
            />
          </div>
        </div>
      </Link>
    </article>
  );
}
