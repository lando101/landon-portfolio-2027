"use client";

import { CaretDownIcon } from "@phosphor-icons/react";
import { gsap } from "gsap";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import styles from "./testimonials.module.css";

export function TestimonialDisclosure({ children }: { children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const content = contentRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!content || motion.matches || typeof IntersectionObserver === "undefined") return;

    const cards = Array.from(content.querySelectorAll<HTMLElement>(`.${styles.card}`));
    const pending = new Set<Element>(cards);
    const context = gsap.context(() => {
      gsap.set(cards, { y: 40, opacity: 0 });
    }, content);

    const observer = new IntersectionObserver((entries) => {
      if (motion.matches) return;
      const visible = entries
        .filter((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.1 && pending.delete(entry.target))
        .sort((a, b) =>
          a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left,
        );
      if (!visible.length) return;

      const targets = visible.map(({ target }) => target);
      targets.forEach((target) => observer.unobserve(target));

      context.add(() => {
        gsap.to(targets, {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "expo.out",
          stagger: 0.08,
          clearProps: "transform,opacity",
        });
      });
    }, { threshold: 0.1 });

    cards.forEach((card) => observer.observe(card));

    const stopForReducedMotion = () => {
      if (!motion.matches) return;
      observer.disconnect();
      pending.clear();
      context.revert();
    };
    motion.addEventListener("change", stopForReducedMotion);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", stopForReducedMotion);
      context.revert();
    };
  }, []);

  useEffect(() => {
    const panel = panelRef.current;
    const content = contentRef.current;
    if (!panel || !content) return;

    const measure = () => panel.style.setProperty("--feedback-height", `${Math.ceil(content.getBoundingClientRect().height)}px`);
    measure();

    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(content);
    window.addEventListener("resize", measure);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  function keepButtonVisible() {
    const button = buttonRef.current;
    if (button && document.activeElement === button) {
      button.scrollIntoView({ block: "nearest", behavior: "instant" });
    }
  }

  function toggleExpanded() {
    setExpanded(!expanded);
    if (expanded && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      requestAnimationFrame(keepButtonVisible);
    }
  }

  return (
    <div className={styles.disclosure} data-expanded={expanded}>
      <div
        id="testimonials-feedback"
        ref={panelRef}
        className={styles.preview}
        onTransitionEnd={(event) => {
          if (!expanded && event.target === event.currentTarget && event.propertyName === "max-height") {
            keepButtonVisible();
          }
        }}
      >
        <div ref={contentRef}>{children}</div>
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          ref={buttonRef}
          className={styles.toggle}
          aria-expanded={expanded}
          aria-controls="testimonials-feedback"
          onClick={toggleExpanded}
        >
          {expanded ? "Show fewer" : "View all testimonials"}
          <CaretDownIcon aria-hidden size={16} weight="bold" className={styles.chevron} />
        </button>
      </div>
    </div>
  );
}
