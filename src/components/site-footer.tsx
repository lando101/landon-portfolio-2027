import { cacheLife } from "next/cache";
import Link from "next/link";
import { projectPath, projects } from "@/content/projects";
import { SiteWordmark } from "./site-wordmark";
import styles from "./site-footer.module.css";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return Math.max(2027, new Date().getFullYear());
}

export function SiteFooter() {
  return (
    <footer className={`${styles.footer} font-funnel`}>
      <div className={`site-container site-container-wide ${styles.inner}`}>
        <SiteWordmark />

        <nav aria-label="Footer navigation">
          <ul className={styles.links} role="list">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link href={projectPath(project.slug)} prefetch={project.protected ? false : undefined}>
                  {project.title}
                </Link>
              </li>
            ))}
            <li>
              <a href="https://codepen.io/lando101/pens/public" target="_blank" rel="noopener noreferrer">
                CodePen
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/4921117/" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
        </nav>

        <p className={styles.copyright}>© <CopyrightYear /> Messmer LLC. All rights reserved.</p>
      </div>
    </footer>
  );
}
