"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/content/projects";

const featured = projects.filter((project) => project.featured);

const navLinkClass =
  "font-funnel text-base font-medium text-black transition hover:text-[#0088ff]";

// Framer's Projects trigger sits a step lighter than the plain links and
// lightens further on hover (measured: #666 closed, #888 hovered).
const triggerClass =
  "font-funnel text-base font-medium text-[#666666] transition hover:text-[#888888]";

const menuItemClass =
  "-mx-2.5 block rounded-md px-2.5 py-1 font-brand text-[15px] font-medium text-[#444444] transition hover:bg-black/[0.04]";

const mobileLinkClass =
  "-mx-2.5 block rounded-md px-2.5 py-1.5 font-funnel text-base font-medium text-black transition hover:bg-black/[0.04]";

const panelClass =
  "absolute right-0 top-full mt-2 rounded-[15px] bg-white p-[15px] shadow-[0_0_0_1px_rgba(0,0,0,0.05)]";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 14 14"
      fill="none"
      stroke="#aaa"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-3.5 w-3.5 transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
    >
      <path d="M3 5.5L7 9.5L11 5.5" />
    </svg>
  );
}

export function Nav() {
  const pathname = usePathname();
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  // Close every menu when the route changes (render-phase reset, per
  // react.dev/learn/you-might-not-need-an-effect).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setProjectsOpen(false);
    setMobileOpen(false);
    setMobileProjectsOpen(false);
  }

  // Close on outside click or Escape.
  useEffect(() => {
    if (!projectsOpen && !mobileOpen) return;
    const onMouseDown = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setProjectsOpen(false);
        setMobileOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setProjectsOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [projectsOpen, mobileOpen]);

  return (
    <div ref={navRef} className="relative flex items-center">
      {/* Desktop nav */}
      <div className="hidden items-center gap-5 md:flex">
        <div className="relative">
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={projectsOpen}
            onClick={() => setProjectsOpen((open) => !open)}
            className={`inline-flex items-center gap-1.5 ${navLinkClass}`}
          >
            Projects
            <Chevron open={projectsOpen} />
          </button>
          {projectsOpen && (
            <div className={`${panelClass} w-56`}>
              <ul className="flex flex-col gap-[5px]">
                {featured.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className={menuItemClass}
                    >
                      {project.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <Link
          href="/about"
          aria-current={pathname === "/about" ? "page" : undefined}
          className={navLinkClass}
        >
          About Me
        </Link>
        <a href="mailto:hello@landonux.design" className={navLinkClass}>
          Contact
        </a>
      </div>

      {/* Mobile nav */}
      <button
        type="button"
        aria-expanded={mobileOpen}
        aria-label="Toggle menu"
        onClick={() => setMobileOpen((open) => !open)}
        className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] md:hidden"
      >
        <span
          className={`h-0.5 w-5 rounded-full bg-[#999999] transition-transform duration-200 ${
            mobileOpen ? "translate-y-[3.5px] rotate-45" : ""
          }`}
        />
        <span
          className={`h-0.5 w-5 rounded-full bg-[#999999] transition-transform duration-200 ${
            mobileOpen ? "-translate-y-[3.5px] -rotate-45" : ""
          }`}
        />
      </button>
      {mobileOpen && (
        <div className={`${panelClass} w-64 md:hidden`}>
          <button
            type="button"
            aria-expanded={mobileProjectsOpen}
            onClick={() => setMobileProjectsOpen((open) => !open)}
            className="flex w-full items-center justify-between gap-1.5 rounded-md px-2.5 py-1.5 font-funnel text-base font-medium text-black transition hover:bg-black/[0.04]"
          >
            Projects
            <Chevron open={mobileProjectsOpen} />
          </button>
          {mobileProjectsOpen && (
            <ul className="mb-1 mt-1 flex flex-col gap-[5px] pl-4">
              {featured.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className={menuItemClass}
                  >
                    {project.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Link
            href="/about"
            aria-current={pathname === "/about" ? "page" : undefined}
            className={mobileLinkClass}
          >
            About Me
          </Link>
          <a
            href="mailto:hello@landonux.design"
            className={mobileLinkClass}
          >
            Contact
          </a>
        </div>
      )}
    </div>
  );
}