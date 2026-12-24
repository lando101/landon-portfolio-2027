import { ArrowLeftIcon, ArrowUpRightIcon, ShieldIcon } from "@phosphor-icons/react/ssr";
import type { StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Project } from "@/content/projects";
import Silk from "./react-bits/Silk";
import AnimatedContent from "./react-bits/AnimatedContent";
import { CaseStudyHeroImage } from "./case-study-hero-image";
import styles from "./case-study-intro.module.css";

type HeroProps = {
  project: Pick<Project, "title" | "registered" | "nda">;
  subtitle: string;
  description: ReactNode;
  projectLink?: { label: string; href: string };
  disciplines: string[];
  image: StaticImageData;
  alt: string;
  gradient?: string[];
};

export function CaseStudyHero({ project, subtitle, description, projectLink, disciplines, image, alt, gradient }: HeroProps) {
  return (
    <header className={styles.hero}>
      {gradient && (
        <div
          className={styles.gradientLayer}
          style={{ background: `linear-gradient(225deg, ${gradient.join(", ")})` }}
          aria-hidden="true"
        >
          <div className={styles.backdrop}>
            <Silk
              color={gradient[0]}
              sheenColor={gradient[1]}
              rotation={-0.45}
              speed={3.2}
              scale={1.3}
              depth={0.2}
              sheen={0.35}
              glow={0.12}
              ripple={0.55}
              wave={1.1}
              noiseIntensity={0.35}
              mouseInteraction={false}
              clickRipple={false}
              intro
              lightMode
              dpr={1}
            />
          </div>
        </div>
      )}
      <AnimatedContent className="site-container site-container-wide" distance={20} duration={0.8} ease="power2.out" trigger="mount" replayOnRevisit once>
        <Link className={styles.back} href="/"><ArrowLeftIcon aria-hidden /> Back</Link>
      </AnimatedContent>
      <div className={`site-container ${styles.intro}`}>
        <AnimatedContent distance={28} duration={0.85} ease="power2.out" delay={0.08} stagger={0.12} trigger="mount" replayOnRevisit once>
          <h1>{project.title}{project.registered && <sup>®</sup>}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
          <p className={styles.description}>
            {description}
            {projectLink && (
              <a className={styles.explore} href={projectLink.href} target="_blank" rel="noopener noreferrer">
                {projectLink.label}<ArrowUpRightIcon size={18} aria-hidden />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </p>
          <ul className={styles.tags} aria-label="Disciplines">
            {disciplines.map(tag => <li key={tag}>{tag}</li>)}
          </ul>
        </AnimatedContent>
        <AnimatedContent className={styles.cover} distance={32} duration={0.95} ease="power2.out" delay={0.2} trigger="mount" replayOnRevisit once>
          <CaseStudyHeroImage src={image.src} alt={alt} width={image.width} height={image.height} />
        </AnimatedContent>
      </div>
      {project.nda && (
        <aside className={`site-container ${styles.nda}`} aria-label="Confidentiality notice">
          <AnimatedContent className={styles.ndaContent} distance={16} duration={0.8} ease="power2.out" delay={0.4} trigger="mount" replayOnRevisit once>
            <ShieldIcon aria-hidden size={20} weight="regular" />
            <div className={styles.ndaCopy}>
              <strong>Protected by NDA</strong>
              <p>Select details have been omitted to protect client confidentiality.</p>
            </div>
          </AnimatedContent>
        </aside>
      )}
    </header>
  );
}

export function CaseStudyOverview({ summary, facts, children }: {
  summary: ReactNode;
  facts: { label: string; value: ReactNode }[];
  children: ReactNode;
}) {
  return (
    <section id="overview" className={`site-container ${styles.overview}`} aria-labelledby="overview-heading">
      <AnimatedContent distance={28} duration={0.85} ease="power2.out" threshold={0.15} stagger={0.12} hideUntilReady replayOnRevisit once>
        <h2 id="overview-heading">Overview</h2>
        {summary}
        <dl>
          {facts.map(({ label, value }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </AnimatedContent>
      <AnimatedContent distance={28} duration={0.85} ease="power2.out" threshold={0.15} delay={0.12} stagger={0.12} hideUntilReady replayOnRevisit once>
        {children}
      </AnimatedContent>
    </section>
  );
}
