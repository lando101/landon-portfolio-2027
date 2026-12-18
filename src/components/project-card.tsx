import { ArrowRightIcon, InfoIcon, LockIcon, LockOpenIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { ProjectCardEffects } from "./project-card-effects";
import styles from "./project-card.module.css";

export function ProjectCard({ project }: { project: Project }) {
  const titleId = `project-${project.slug}-title`;
  const actionId = `project-${project.slug}-action`;
  const noticeId = `project-${project.slug}-notice`;
  const accessId = `project-${project.slug}-access`;
  // Display the planned access statuses while the case-study access rules are migrated.
  const locked = project.slug === "opas-portal" || project.slug === "global-relight";
  const AccessIcon = locked ? LockIcon : LockOpenIcon;

  return (
    <article>
      <ProjectCardEffects className={styles.spotlight}>
        <Link
          href={`/projects/${project.slug}`}
          aria-labelledby={`${actionId} ${titleId}`}
          aria-describedby={project.nda ? `${noticeId} ${accessId}` : accessId}
          className={`${styles.card} font-funnel`}
        >
          {project.nda && (
            <div className={styles.notice} id={noticeId}>
              <InfoIcon aria-hidden size={18} weight="regular" />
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
                <p className={`${styles.client} font-jetbrains`}>{project.client}</p>
              </div>
              <ul className={styles.tags} role="list" aria-label="Project disciplines">
                {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              <p className={styles.description}>{project.tagline}</p>
              <div className={styles.actions}>
                <span className={styles.cta} id={actionId}>
                  View case study <ArrowRightIcon aria-hidden size={18} weight="bold" />
                </span>
                <span className={styles.accessStatus}>
                  <AccessIcon aria-hidden size={20} weight="regular" />
                  <span className={styles.accessTooltip} id={accessId} role="tooltip">
                    {locked ? "Requires passcode to view" : "Access granted"}
                  </span>
                </span>
              </div>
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
        <span className={`${styles.shade} scroll-stack-card__shade`} aria-hidden="true" />
      </ProjectCardEffects>
    </article>
  );
}
