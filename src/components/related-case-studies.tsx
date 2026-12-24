import { ArrowDownIcon, InfoIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { projectPath, projects } from "@/content/projects";
import Magnet from "./react-bits/Magnet";
import styles from "./related-case-studies.module.css";

export function RelatedCaseStudies({ slugs }: { slugs: string[] }) {
  const related = slugs.flatMap(slug => {
    const project = projects.find(item => item.slug === slug);
    return project ? [project] : [];
  });

  return (
    <section id="related-work" className={`site-container ${styles.section}`} aria-labelledby="related-work-title">
      <header className={styles.heading}>
        <h2 id="related-work-title">Thanks for reading!</h2>
        <p className={styles.subtitle}>
          <ArrowDownIcon aria-hidden size={22} />
          <span>Check out more work</span>
          <ArrowDownIcon aria-hidden size={22} />
        </p>
      </header>
      <div className={styles.grid}>
        {related.map(project => (
          <Magnet
            key={project.slug}
            padding={100}
            magnetStrength={28}
            maxOffset={8}
            spring={{ damping: 24 }}
            style={{ display: "grid", width: "100%" }}
            innerClassName={styles.magnetInner}
          >
            <Link
              className={styles.card}
              href={projectPath(project.slug)}
              prefetch={project.protected ? false : undefined}
              aria-label={`View ${project.title} case study`}
            >
              {project.nda && (
                <div className={styles.notice}>
                  <InfoIcon aria-hidden weight="regular" size={24} />
                  <div>
                    <p className={styles.noticeTitle}>Protected by NDA</p>
                    <p className={styles.noticeDetail}>
                      {project.protected
                        ? "A passcode is required to view this case study."
                        : "Certain details have been omitted to protect client confidentiality."}
                    </p>
                  </div>
                </div>
              )}
              <div className={styles.body}>
                <Image
                  className={styles.image}
                  src={project.image}
                  alt=""
                  width={1800}
                  height={1800}
                  sizes="(min-width: 1100px) 432px, (min-width: 768px) 40vw, 90vw"
                />
                <h3 className={styles.title}>{project.title}{project.registered && <sup>®</sup>}</h3>
                <ul className={styles.tags} aria-label="Project disciplines">
                  {project.tags.map(tag => <li key={tag}>{tag}</li>)}
                </ul>
                <span className={styles.button}>View case study</span>
              </div>
            </Link>
          </Magnet>
        ))}
      </div>
    </section>
  );
}
