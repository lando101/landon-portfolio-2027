"use client";

import { ListIcon, XIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { projectPath, projects } from "@/content/projects";
import { contactEmail } from "@/lib/site";
import GlideSelect from "./react-bits/GlideSelect";

const featured = projects
  .filter((project) => project.featured)
  .map(({ slug, title }) => ({ value: projectPath(slug), label: title }));

const navLinkClass =
  "font-funnel text-base font-medium text-black transition hover:text-[#0088ff]";

const mobileLinkClass =
  "block rounded-md px-2.5 py-1.5 font-funnel text-base font-medium text-black transition hover:bg-black/[0.04]";

function ProjectSelect({
  mobile = false,
  onNavigate,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const router = useRouter();

  return (
    <GlideSelect
      options={featured}
      value=""
      placeholder="Projects"
      ariaLabel="Projects"
      size={mobile ? "lg" : "md"}
      menuWidth={224}
      radius={14}
      surfaceColor="#ffffff"
      highlightColor="#edf6f0"
      accentColor="#1e7a55"
      textColor="#27272a"
      className="font-funnel"
      onChange={(href) => {
        onNavigate?.();
        router.push(href);
      }}
    />
  );
}

export function Nav() {
  const pathname = usePathname();
  return <NavMenu key={pathname} pathname={pathname} />;
}

function NavMenu({ pathname }: { pathname: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setMobileOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <nav ref={navRef} aria-label="Main navigation" className="relative flex items-center">
      <div className="hidden items-center gap-5 md:flex">
        <ProjectSelect />
        <Link
          href="/about"
          aria-current={pathname === "/about" ? "page" : undefined}
          className={navLinkClass}
        >
          About me
        </Link>
        <a href={`mailto:${contactEmail}`} className={navLinkClass}>
          Contact
        </a>
      </div>

      <button
        ref={toggleRef}
        type="button"
        aria-expanded={mobileOpen}
        aria-controls={mobileOpen ? "mobile-navigation" : undefined}
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        onClick={() => setMobileOpen((open) => !open)}
        className="grid size-10 place-items-center text-muted md:hidden"
      >
        {mobileOpen ? <XIcon aria-hidden size={24} /> : <ListIcon aria-hidden size={24} />}
      </button>
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="absolute right-0 top-full mt-2 grid w-64 justify-items-stretch rounded-[15px] bg-white p-3 shadow-[0_0_0_1px_rgba(0,0,0,0.06)] md:hidden"
        >
          <div className="justify-self-start">
            <ProjectSelect mobile onNavigate={() => setMobileOpen(false)} />
          </div>
          <Link
            href="/about"
            aria-current={pathname === "/about" ? "page" : undefined}
            className={mobileLinkClass}
          >
            About me
          </Link>
          <a href={`mailto:${contactEmail}`} className={mobileLinkClass}>
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
