import type { Metadata } from "next";
import { ArrowLeftIcon, EnvelopeSimpleIcon, LockSimpleIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { findProjectByPath, projectPath } from "@/content/projects";
import { isUnlocked } from "@/lib/auth";
import { contactEmail } from "@/lib/site";
import { UnlockForm } from "@/components/unlock-form";
import AnimatedContent from "@/components/react-bits/AnimatedContent";
import buttonStyles from "@/components/cta-buttons.module.css";
import styles from "./unlock.module.css";

export const metadata: Metadata = {
  title: "Protected project",
  robots: { index: false, follow: true },
};

// Renders at request time: reads searchParams for the redirect target.
export const instant = false;

type SearchParams = {
  next?: string | string[];
};

export default async function UnlockPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const { next } = await searchParams;
  const project = findProjectByPath(typeof next === "string" ? next : undefined);
  const target = project ? projectPath(project.slug) : "/#work";
  if (await isUnlocked()) redirect(target);
  const emailSubject = encodeURIComponent(`Portfolio passcode request${project ? ` for ${project.title}` : ""}`);

  return (
    <section className={`${styles.section} font-funnel`} aria-labelledby="unlock-title">
      <AnimatedContent className={styles.backRow} distance={20} duration={0.8} ease="power2.out" trigger="mount" once>
        <Link href="/#work" className={`${buttonStyles.secondary} ${styles.backButton}`}>
          <ArrowLeftIcon size={18} weight="regular" aria-hidden /> Back to projects
        </Link>
      </AnimatedContent>

      <div className={styles.panel} data-project={Boolean(project)}>
        <AnimatedContent
          className={styles.copy}
          distance={24}
          duration={0.85}
          ease="power2.out"
          stagger={0.12}
          trigger="mount"
          delay={0.08}
          once
        >
          <span className={styles.lock} aria-hidden="true"><LockSimpleIcon size={24} weight="regular" /></span>
          <div className={styles.intro}>
            <h1 id="unlock-title" className={styles.heading}>
              Unlock {project?.title ?? "case study"}{project?.registered && <sup>®</sup>}
            </h1>
            <p className={styles.description}>Enter your six-digit passcode to view this case study.</p>
          </div>

          <UnlockForm next={target} />

          <div className={styles.contact}>
            <p className={styles.contactHeading}>Need a passcode?</p>
            <p className={styles.description}>Email or call me to request access.</p>
            <a href={`mailto:${contactEmail}?subject=${emailSubject}`} className={styles.contactLink}>
              <EnvelopeSimpleIcon size={19} weight="regular" aria-hidden /> {contactEmail}
            </a>
            <a href="tel:+14123604941" className={styles.contactLink}>
              <PhoneIcon size={19} weight="regular" aria-hidden /> (412) 360-4941
            </a>
          </div>
        </AnimatedContent>

        {project && (
          <AnimatedContent className={styles.preview} distance={32} duration={0.95} ease="power2.out" delay={0.24} trigger="mount" once>
            <div className={styles.previewImage}>
              <Image src={project.image} alt={`Preview of ${project.title}`} fill sizes="(min-width: 810px) 400px, 100vw" />
            </div>
            <p className={`${styles.projectClient} font-jetbrains`}>{project.client}</p>
          </AnimatedContent>
        )}
      </div>
      <noscript><p className={styles.noscript}>Please enable JavaScript to enter your passcode.</p></noscript>
    </section>
  );
}
