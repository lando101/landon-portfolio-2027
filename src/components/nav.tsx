"use client";

import { ArrowRightIcon, CaretDownIcon, ListIcon, XIcon } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SocialLinks } from "@/app/social-links";
import { projectPath, projects } from "@/content/projects";
import { contactEmail } from "@/lib/site";
import { ContactButton } from "./contact-button";
import { SiteWordmark } from "./site-wordmark";
import styles from "./nav.module.css";

const desktopQuery = "(min-width: 768px)";
const projectLinks = [
  ...projects.filter((project) => project.featured).map((project) => ({
    href: projectPath(project.slug),
    title: project.title,
    description: project.navDescription,
    prefetch: project.protected ? false : undefined,
  })),
  { href: "/#work", title: "All projects", description: "Browse all case studies", prefetch: undefined },
];

type LinkProps = { pathname: string; onNavigate: () => void };

function ProjectLinks({ pathname, onNavigate }: LinkProps) {
  return (
    <div className={styles.panel}>
      <ul className={styles.grid} role="list">
        {projectLinks.map(({ href, title, description, prefetch }) => (
          <li key={href}>
            <Link
              className={styles.project}
              href={href}
              prefetch={prefetch}
              aria-current={pathname === href ? "page" : undefined}
              onClick={onNavigate}
            >
              <span>{title}</span>
              <span className={styles.description}>{description}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link className={styles.feature} href="/#personal-projects" onClick={onNavigate}>
        <div className={styles.cover}>
          <Image src="/personal-projects/puerto-rico.webp" alt="" fill sizes="240px" />
        </div>
        <span>Personal projects</span>
        <span className={styles.description}>Travel films and UI concepts</span>
        <span className={styles.action}>
          Explore projects <ArrowRightIcon aria-hidden size={16} weight="bold" />
        </span>
      </Link>
    </div>
  );
}

function DirectLinks({ pathname, onNavigate }: LinkProps) {
  return (
    <>
      <Link
        href="/about"
        aria-current={pathname === "/about" ? "page" : undefined}
        className={styles.item}
        onClick={onNavigate}
      >
        About me
      </Link>
      <a href={`mailto:${contactEmail}`} className={styles.item} onClick={onNavigate}>
        Contact
      </a>
    </>
  );
}

function MobileMenu({ pathname }: { pathname: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);

  async function dismiss() {
    const drawer = dialog.current;
    if (!drawer?.open || drawer.dataset.closing) return;

    // Keep the native modal and its backdrop alive until the exit finishes.
    drawer.dataset.closing = "true";
    await Promise.allSettled(drawer.getAnimations().map((animation) => animation.finished));
    drawer.close();
    delete drawer.dataset.closing;
  }

  useEffect(() => {
    void dismiss();
  }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia(desktopQuery);
    desktop.addEventListener("change", dismiss);
    return () => desktop.removeEventListener("change", dismiss);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls="mobile-navigation"
        aria-label="Open menu"
        className={styles.toggle}
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        <ListIcon aria-hidden size={24} />
      </button>
      <dialog
        id="mobile-navigation"
        ref={dialog}
        className={styles.drawer}
        aria-label="Main navigation"
        onCancel={(event) => {
          event.preventDefault();
          void dismiss();
        }}
        onClose={() => {
          setOpen(false);
          setProjectsOpen(false);
        }}
      >
        <div className={styles.bar}>
          <SiteWordmark onClick={dismiss} />
          <button type="button" aria-label="Close menu" className={styles.toggle} onClick={dismiss} autoFocus>
            <XIcon aria-hidden size={23} />
          </button>
        </div>
        {open && (
          <div className={styles.drawerBody}>
            <div className={styles.accordion}>
              <button
                type="button"
                className={styles.item}
                aria-expanded={projectsOpen}
                aria-controls="mobile-projects"
                onClick={() => setProjectsOpen(!projectsOpen)}
              >
                Projects <CaretDownIcon aria-hidden size={16} weight="bold" />
              </button>
              <div id="mobile-projects" hidden={!projectsOpen}>
                <ProjectLinks pathname={pathname} onNavigate={dismiss} />
              </div>
            </div>
            <DirectLinks pathname={pathname} onNavigate={dismiss} />
            <div className={styles.drawerActions}>
              <ContactButton label="Let's build together" className={styles.drawerCta} onClick={dismiss} />
              <SocialLinks className={styles.drawerSocials} onClick={dismiss} />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

export function Nav() {
  const pathname = usePathname();
  return (
    <nav className={`${styles.nav} font-funnel`} aria-label="Main navigation">
      <MobileMenu pathname={pathname} />
      <DesktopMenu key={pathname} pathname={pathname} />
    </nav>
  );
}

function DesktopMenu({ pathname }: { pathname: string }) {
  const [projectsOpen, setProjectsOpen] = useState<"hover" | "click" | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  function closeProjects() {
    window.clearTimeout(closeTimer.current);
    setProjectsOpen(null);
  }

  useEffect(() => {
    const desktop = window.matchMedia(desktopQuery);
    desktop.addEventListener("change", closeProjects);
    return () => {
      desktop.removeEventListener("change", closeProjects);
      window.clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!projectsOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) closeProjects();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      closeProjects();
      if (panelRef.current?.contains(document.activeElement)) projectsRef.current?.focus();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [projectsOpen]);

  return (
    <div ref={navRef} className={styles.links}>
      <div
        onPointerEnter={(event) => {
          if (event.pointerType !== "mouse") return;
          window.clearTimeout(closeTimer.current);
          setProjectsOpen((mode) => mode ?? "hover");
        }}
        onPointerLeave={(event) => {
          if (event.pointerType !== "mouse") return;
          closeTimer.current = window.setTimeout(() => {
            if (!panelRef.current?.matches(":focus-within")) setProjectsOpen(null);
          }, 160);
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) closeProjects();
        }}
      >
        <button
          ref={projectsRef}
          type="button"
          aria-expanded={!!projectsOpen}
          aria-controls="project-links"
          className={styles.item}
          onClick={() => setProjectsOpen((mode) => mode === "click" ? null : "click")}
          onKeyDown={(event) => {
            if (event.key !== "ArrowDown") return;
            event.preventDefault();
            setProjectsOpen("click");
            requestAnimationFrame(() => panelRef.current?.querySelector("a")?.focus());
          }}
        >
          Projects <CaretDownIcon aria-hidden size={14} weight="bold" />
        </button>
        <div id="project-links" ref={panelRef} className={styles.dropdown} hidden={!projectsOpen}>
          <ProjectLinks pathname={pathname} onNavigate={closeProjects} />
        </div>
      </div>
      <DirectLinks pathname={pathname} onNavigate={closeProjects} />
    </div>
  );
}
