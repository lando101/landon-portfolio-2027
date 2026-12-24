"use client";

import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  CaretLeftIcon,
  CaretRightIcon,
  MapPinIcon,
  PlayIcon,
  XLogoIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { ProjectCardEffects } from "./project-card-effects";
import { ProjectSectionHeading } from "./project-section-heading";
import styles from "./personal-projects.module.css";

const projects = [
  {
    slug: "puerto-rico",
    title: "Puerto Rico",
    description: "A short film capturing our time in Puerto Rico.",
    video: "lzvvdEYhlIg",
  },
  {
    slug: "wyoming",
    title: "Wyoming",
    description: "Exploring Grand Teton and Yellowstone through film.",
    video: "L4A3boXvxyw",
  },
  {
    slug: "utah",
    title: "Utah",
    description: "A short film about Canyonlands and Arches National Parks.",
    video: "iCwnMGTQXAI",
  },
  {
    slug: "india",
    title: "India",
    description: "A personal look at our travels through southern India.",
    video: "lHmiGqDxS9E",
  },
  {
    slug: "warzone",
    title: "Warzone UI Concept",
    description: "My take on the Call of Duty: Warzone interface.",
    href: "https://x.com/CallofDutyComms/status/1695802815019425922/photo/1",
  },
];

const desktopQuery = "(min-width: 810px)";
const previewSizes = "(min-width: 1208px) 502px, (min-width: 810px) calc(50vw - 102px), (min-width: 508px) 406px, 85vw";

function subscribeToDesktop(onChange: () => void) {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function PersonalProjects() {
  const [viewportRef, embla] = useEmblaCarousel({
    align: "center",
    loop: true,
    duration: 34,
    watchFocus: false,
    breakpoints: {
      [desktopQuery]: {
        align: (viewportWidth, slideWidth) => (viewportWidth - 2 * slideWidth) / 2,
      },
      "(prefers-reduced-motion: reduce)": { duration: 0 },
    },
  });
  const desktop = useSyncExternalStore(
    subscribeToDesktop,
    () => window.matchMedia(desktopQuery).matches,
    () => false,
  );
  const [active, setActive] = useState(0);
  const [playingVideo, setPlayingVideo] = useState<string>();

  useEffect(() => {
    if (!embla) return;

    const syncActive = () => setActive(embla.selectedScrollSnap());
    const onSelect = () => {
      syncActive();
      setPlayingVideo(undefined);
    };

    embla.on("select", onSelect).on("reInit", syncActive);
    return () => {
      embla.off("select", onSelect).off("reInit", syncActive);
    };
  }, [embla]);

  return (
    <section id="personal-projects" aria-labelledby="personal-projects-title" className={styles.section}>
      <p className={`${styles.kicker} font-funnel`}>
        <ArrowDownIcon aria-hidden size={18} /> Beyond client work <ArrowDownIcon aria-hidden size={18} />
      </p>
      <ProjectSectionHeading
        id="personal-projects-title"
        className={`site-container ${styles.heading} font-jetbrains`}
        text="PERSONAL PROJECTS // VIDEO + DESIGN"
        slashesClassName={styles.slashes}
        plusClassName={styles.plus}
      />

      <div
        className={styles.carousel}
        role="group"
        aria-roledescription="carousel"
        aria-labelledby="personal-projects-title"
        onKeyDown={(event) => {
          if (!embla || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
          event.preventDefault();
          if ((event.target as HTMLElement).closest("article")) {
            event.currentTarget.querySelector<HTMLButtonElement>(`.${styles.arrows} button`)
              ?.focus({ preventScroll: true });
          }
          if (event.key === "ArrowRight") embla.scrollNext();
          else embla.scrollPrev();
        }}
      >
        <div className={styles.viewport} ref={viewportRef}>
          <div className={styles.track}>
            {projects.map((project, index) => {
              const isActive = index === active;
              const isNext = index === (active + 1) % projects.length;
              const visible = isActive || (isNext && desktop);
              const preview = (
                <Image
                  src={`/personal-projects/${project.slug}.webp`}
                  alt=""
                  fill
                  sizes={previewSizes}
                />
              );

              return (
                <div
                  key={project.slug}
                  className={styles.slide}
                  inert={!visible}
                  data-active={isActive}
                  data-next={isNext}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${projects.length}: ${project.title}`}
                >
                  <ProjectCardEffects className={styles.spotlight}>
                    <article className={`${styles.card} font-funnel`}>
                      <div className={styles.media}>
                        {project.video ? (
                          visible && playingVideo === project.video ? (
                            <iframe
                              ref={(frame) => { frame?.focus({ preventScroll: true }); }}
                              src={`https://www.youtube-nocookie.com/embed/${project.video}?autoplay=1&playsinline=1&rel=0`}
                              title={`${project.title} travel film on YouTube`}
                              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                              allowFullScreen
                            />
                          ) : (
                            <button
                              type="button"
                              className={styles.play}
                              aria-label={`Play ${project.title}`}
                              onClick={() => setPlayingVideo(project.video)}
                            >
                              {preview}
                              <span className={styles.playIcon} aria-hidden="true">
                                <PlayIcon size={26} weight="fill" />
                              </span>
                            </button>
                          )
                        ) : (
                          <a className={styles.designPreview} href={project.href} aria-label="View the Warzone UI Concept post on X">
                            {preview}
                          </a>
                        )}
                      </div>

                      <div className={styles.copy}>
                        <div>
                          <h3 className={styles.title}>{project.title}</h3>
                          <p className={styles.description}>{project.description}</p>
                        </div>
                        <ul className={styles.details} role="list" aria-label="Project details">
                          {project.video ? (
                            <>
                              <li><YoutubeLogoIcon aria-hidden weight="fill" /> YouTube</li>
                              <li>
                                <MapPinIcon aria-hidden weight="fill" />
                                {project.title}
                              </li>
                            </>
                          ) : (
                            <>
                              <li>469k views</li>
                              <li>4k likes</li>
                              <li><XLogoIcon role="img" aria-label="X" weight="fill" /></li>
                            </>
                          )}
                        </ul>
                        <a
                          className={styles.cta}
                          href={project.video ? `https://youtu.be/${project.video}` : project.href}
                          aria-label={project.video ? `Watch ${project.title} on YouTube` : "View the Warzone UI Concept post on X"}
                        >
                          {project.video ? "Watch video" : "View post"} <ArrowUpRightIcon aria-hidden size={14} />
                        </a>
                      </div>
                    </article>
                  </ProjectCardEffects>
                </div>
              );
            })}
          </div>
        </div>

        <div className={styles.arrows}>
          <button type="button" aria-label="Previous project" onClick={() => embla?.scrollPrev()}>
            <CaretLeftIcon aria-hidden size={24} weight="bold" />
          </button>
          <button type="button" aria-label="Next project" onClick={() => embla?.scrollNext()}>
            <CaretRightIcon aria-hidden size={24} weight="bold" />
          </button>
        </div>

        <div className={styles.dots} role="group" aria-label="Choose a personal project">
          {projects.map((project, index) => (
            <button
              type="button"
              key={project.slug}
              aria-label={`Show ${project.title}`}
              aria-current={active === index ? "true" : undefined}
              onClick={() => embla?.scrollTo(index)}
            />
          ))}
        </div>
        <p className="sr-only" role="status">
          {projects[active].title}, project {active + 1} of {projects.length}
        </p>
      </div>
    </section>
  );
}
