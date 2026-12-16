"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import styles from "./personal-projects.module.css";

const projects = [
  {
    slug: "puerto-rico",
    title: "Puerto Rico",
    description: "A cinematic record of our trip to Puerto Rico.",
    video: "lzvvdEYhlIg",
  },
  {
    slug: "wyoming",
    title: "Wyoming",
    description: "A travel film from Grand Teton and Yellowstone.",
    video: "L4A3boXvxyw",
  },
  {
    slug: "utah",
    title: "Utah",
    description: "A travel film from Canyonlands and Arches National Parks.",
    video: "iCwnMGTQXAI",
  },
  {
    slug: "india",
    title: "India",
    description: "A cinematic record of our travels through southern India.",
    video: "lHmiGqDxS9E",
  },
  {
    slug: "warzone",
    title: "Warzone UI Concept",
    description: "A Call of Duty: Warzone interface concept shared across the community.",
    href: "https://x.com/CallofDutyComms/status/1695802815019425922/photo/1",
  },
];

const desktopQuery = "(min-width: 810px)";
const previewSizes = "(min-width: 1474px) 480px, (min-width: 810px) 336px, (min-width: 460px) 404px, 85vw";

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
        <span aria-hidden="true">↓</span> More cool stuff <span aria-hidden="true">↓</span>
      </p>
      <h2 id="personal-projects-title" className={`${styles.heading} font-jetbrains`}>
        PERSONAL PROJECTS <span className={styles.slashes}>{"//"}</span> VIDEO{" "}
        <span className={styles.plus}>+</span> DESIGN
      </h2>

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
                              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l12-7Z" /></svg>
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
                            <li><span aria-hidden="true">▶</span> YouTube</li>
                            <li>
                              <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor">
                                <path d="M8 1a5 5 0 0 0-5 5c0 3.1 5 9 5 9s5-5.9 5-9a5 5 0 0 0-5-5Zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z" />
                              </svg>
                              {project.title}
                            </li>
                          </>
                        ) : (
                          <>
                            <li>469k views</li>
                            <li>4k likes</li>
                            <li>X</li>
                          </>
                        )}
                      </ul>
                      <a
                        className={styles.cta}
                        href={project.video ? `https://youtu.be/${project.video}` : project.href}
                        aria-label={project.video ? `Watch ${project.title} on YouTube` : "View the Warzone UI Concept post on X"}
                      >
                        {project.video ? "Watch video" : "View post"} <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        <div className={styles.arrows}>
          <button type="button" aria-label="Previous project" onClick={() => embla?.scrollPrev()}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m14 6-6 6 6 6" />
            </svg>
          </button>
          <button type="button" aria-label="Next project" onClick={() => embla?.scrollNext()}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m10 6 6 6-6 6" />
            </svg>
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
