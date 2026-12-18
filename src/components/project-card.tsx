import { ArrowRightIcon, InfoIcon, LockIcon, LockOpenIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { projectPath, type Project } from "@/content/projects";
import { isUnlocked } from "@/lib/auth";
import { ProjectCardEffects } from "./project-card-effects";
import styles from "./project-card.module.css";

function AccessStatus({ id, locked }: { id: string; locked: boolean }) {
  const AccessIcon = locked ? LockIcon : LockOpenIcon;

  return (
    <span className={styles.accessStatus}>
      <AccessIcon aria-hidden size={20} weight="regular" />
      <span className={styles.accessTooltip} id={id} role="tooltip">
        {locked ? "Requires passcode to view" : "Access granted"}
      </span>
    </span>
  );
}

async function ProtectedAccessStatus({ id }: { id: string }) {
  return <AccessStatus id={id} locked={!(await isUnlocked())} />;
}

export function ProjectCard({ project }: { project: Project }) {
  const titleId = `project-${project.slug}-title`;
  const actionId = `project-${project.slug}-action`;
  const noticeId = `project-${project.slug}-notice`;
  const accessId = `project-${project.slug}-access`;

  return (
    <article>
      <ProjectCardEffects className={styles.spotlight}>
        <Link
          href={projectPath(project.slug)}
          prefetch={project.protected ? false : undefined}
          aria-labelledby={`${actionId} ${titleId}`}
          aria-describedby={project.nda ? `${noticeId} ${accessId}` : accessId}
          className={`${styles.card} font-funnel`}
        >
          {project.nda && (
            <div className={styles.notice} id={noticeId}>
              <InfoIcon aria-hidden size={18} weight="regular" />
              <div>
                <p>Protected by NDA</p>
                <p className={styles.noticeDetail}>
                  {project.protected
                    ? "A passcode is required to view this case study."
                    : "Certain details have been omitted to protect client confidentiality."}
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
                {project.protected ? (
                  <Suspense fallback={<AccessStatus id={accessId} locked />}>
                    <ProtectedAccessStatus id={accessId} />
                  </Suspense>
                ) : (
                  <AccessStatus id={accessId} locked={false} />
                )}
              </div>
            </div>
            <div className={styles.cover}>
              <Image
                src={project.image}
                alt=""
                fill
                sizes="(min-width: 1176px) 456px, (min-width: 810px) 42vw, (min-width: 500px) 426px, 90vw"
              />
            </div>
          </div>
        </Link>
        <span className={`${styles.shade} scroll-stack-card__shade`} aria-hidden="true" />
      </ProjectCardEffects>
    </article>
  );
}
