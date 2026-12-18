"use client";

import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import AnimatedContent from "./react-bits/AnimatedContent";
import HoloCard from "./react-bits/HoloCard";
import Magnet from "./react-bits/Magnet";
import styles from "./certifications.module.css";

const certifications = [
  {
    id: "claude",
    badge: "claude.webp",
    title: "Claude Certified Associate",
    year: 2026,
    description: "Anthropic Certified: Applying Claude to business workflows, evaluating AI output, and using AI responsibly.",
    href: "https://www.credly.com/badges/8805622c-8991-463e-9b04-629b62085baf/public_url",
  },
  {
    id: "nng",
    badge: "nng-current.webp",
    title: "NN/g UX Certified",
    year: 2020,
    description: "NN/g UX Certified: Expertise in Research-Driven, User-Centered Design.",
    href: "https://www.nngroup.com/ux-certification/people/",
  },
  {
    id: "google",
    badge: "google-gradient.webp",
    title: "Foundations of UX",
    year: 2022,
    description: "Google UX Design Certified: Foundations in User-Centered Design & Research.",
    href: "https://www.coursera.org/learn/foundations-user-experience-design",
  },
  {
    id: "agile",
    badge: "agile-ica.webp",
    title: "Certified Agile Professional",
    year: 2019,
    description: "ICP Certified: Agile Mindset & Team Collaboration Expert.",
    href: "https://www.icagile.com/credentials/178fb924-c365-46d8-a25b-fd9b517f7f53",
  },
  {
    id: "pega",
    badge: "pega.webp",
    title: "Certified Business Architect",
    year: 2018,
    description: "Pega Certified Business Architect: Expertise in Scalable, Rule-Driven Solutions.",
    href: "https://academy.pega.com/verify-certification?email=landon.messmerjmu%40gmail.com",
  },
];

export function Certifications() {
  const [highlighted, setHighlighted] = useState(false);
  const [viewportRef, embla] = useEmblaCarousel({
    align: "center",
    loop: true,
    duration: 32,
    breakpoints: {
      "(prefers-reduced-motion: reduce)": { duration: 0 },
    },
  });
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [ready, setReady] = useState(false);
  const [foilReady, setFoilReady] = useState(false);

  useEffect(() => {
    if (!embla) return;

    const updateArc = () => {
      const viewport = embla.rootNode().getBoundingClientRect();
      const center = viewport.left + viewport.width / 2;
      const positions = embla.slideNodes().map((slide) => {
        const rect = slide.getBoundingClientRect();
        return { slide, offset: (rect.left + rect.width / 2 - center) / rect.width };
      });

      for (const { slide, offset } of positions) {
        const distance = Math.min(Math.abs(offset), 2.5);
        slide.style.setProperty("--arc-rotation", `${Math.max(-2.5, Math.min(2.5, offset)) * 8}deg`);
        slide.style.setProperty("--arc-drop", `${distance ** 2 * 12}px`);
        slide.style.setProperty("--arc-scale", String(1 - distance * 0.055));
        slide.style.setProperty("--arc-opacity", String(1 - distance * 0.13));
      }
    };

    const syncActive = () => setActive(embla.selectedScrollSnap());
    const onPointerDown = () => setDragging(true);
    const onPointerUp = () => setDragging(false);
    const onReInit = () => {
      syncActive();
      updateArc();
    };

    updateArc();
    syncActive();
    embla.on("scroll", updateArc).on("settle", updateArc)
      .on("select", syncActive).on("reInit", onReInit)
      .on("pointerDown", onPointerDown).on("pointerUp", onPointerUp);

    let cancelled = false;
    void document.fonts.ready.then(() => {
      if (cancelled) return;

      // Recalculate positions with the final font metrics before revealing the cards.
      embla.reInit();
      setReady(true);
    });

    return () => {
      cancelled = true;
      embla.off("scroll", updateArc).off("settle", updateArc)
        .off("select", syncActive).off("reInit", onReInit)
        .off("pointerDown", onPointerDown).off("pointerUp", onPointerUp);
    };
  }, [embla]);

  useEffect(() => {
    if (!embla || !ready || foilReady) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setFoilReady(true);
        observer.disconnect();
      }
    }, { rootMargin: "120px" });
    observer.observe(embla.rootNode());
    return () => observer.disconnect();
  }, [embla, ready, foilReady]);

  return (
    <section id="certifications" aria-labelledby="certifications-title" className={`site-container site-container-wide ${styles.section} font-funnel`}>
      <AnimatedContent
        distance={32}
        duration={0.9}
        ease="power2.out"
        threshold={0.2}
        stagger={0.12}
        onComplete={() => setHighlighted(true)}
        once
      >
        <h2 id="certifications-title" className={`${styles.heading} font-display`}>Certifications That Count.</h2>
        <p className={styles.subtitle} data-highlighted={highlighted}>
          Building expertise across <mark className={styles.highlight}>UX, AI, Agile, and software</mark> development.
        </p>
      </AnimatedContent>

      <AnimatedContent className={styles.carouselGroup} distance={24} duration={0.9} ease="power2.out" threshold={0.15} once>
        <div
          className={styles.carousel}
          data-ready={ready}
          role="group"
          aria-roledescription="carousel"
          aria-labelledby="certifications-title"
          onKeyDown={(event) => {
            if (!embla || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
            event.preventDefault();
            if ((event.target as HTMLElement).closest("a")) {
              event.currentTarget.querySelector<HTMLButtonElement>(`.${styles.arrow}`)
                ?.focus({ preventScroll: true });
            }
            if (event.key === "ArrowLeft") embla.scrollPrev();
            else embla.scrollNext();
          }}
        >
          <div className={styles.viewport} ref={viewportRef} data-dragging={dragging}>
            <ul className={styles.track} role="list">
              {certifications.map(({ id, badge, title, year, description, href }, index) => (
                <li key={id} className={styles.slide} data-active={active === index}>
                  <div className={styles.arcCard}>
                    <Magnet
                      hoverOnly
                      disabled={dragging || active !== index}
                      padding={0}
                      magnetStrength={45}
                      maxOffset={4}
                      spring={{ damping: 24 }}
                      style={{ display: "flex", width: "100%" }}
                      innerClassName={styles.magnetInner}
                    >
                      <a
                        className={styles.card}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        draggable={false}
                        aria-labelledby={`certification-${id}-title`}
                        aria-describedby={`certification-${id}-description certification-${id}-year`}
                      >
                        {foilReady && (
                          <div className={styles.foil} aria-hidden="true">
                            <HoloCard
                              image="/certifications/foil-surface-framed.png"
                              preset="bursts"
                              intensity={0.55}
                              lightSurface
                              scale={1.25}
                              edgeSparkle={1}
                              frame={2}
                              glare={0.25}
                              tiltMax={12}
                              tiltCard={false}
                              hoverScale={1}
                              radius={18}
                              idle
                              shadow
                            />
                          </div>
                        )}
                        <div className={styles.badge}>
                          <Image src={`/certifications/${badge}`} alt="" fill sizes="196px" draggable={false} />
                        </div>
                        <div className={styles.copy}>
                          <h3 id={`certification-${id}-title`} className={styles.title}>{title}</h3>
                          <p id={`certification-${id}-description`} className={styles.description}>{description}</p>
                          <p id={`certification-${id}-year`} className={`${styles.year} font-jetbrains`}>{year}</p>
                        </div>
                      </a>
                    </Magnet>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.controls}>
            <button type="button" className={styles.arrow} aria-label="Previous certification" onClick={() => embla?.scrollPrev()}>
              <CaretLeftIcon size={20} aria-hidden />
            </button>
            <div className={styles.dots} role="group" aria-label="Choose a certification">
              {certifications.map(({ id, title }, index) => (
                <button
                  key={id}
                  type="button"
                  aria-label={`Show ${title}`}
                  aria-current={active === index ? "true" : undefined}
                  onClick={() => embla?.scrollTo(index)}
                />
              ))}
            </div>
            <button type="button" className={styles.arrow} aria-label="Next certification" onClick={() => embla?.scrollNext()}>
              <CaretRightIcon size={20} aria-hidden />
            </button>
          </div>
          <p className="sr-only" aria-live="polite">
            {certifications[active].title}, {active + 1} of {certifications.length}
          </p>
        </div>
      </AnimatedContent>
    </section>
  );
}
