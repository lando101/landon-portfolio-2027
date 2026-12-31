"use client";

import { useEffect, useRef, useState } from "react";

const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const duration = 850;
const frameInterval = 45;

export function ProjectSectionHeading({
  as: Heading = "h2",
  id,
  className,
  text,
  ariaLabel = text,
  slashesClassName,
  plusClassName,
}: {
  as?: "h2" | "h3";
  id: string;
  className: string;
  text: string;
  ariaLabel?: string;
  slashesClassName?: string;
  plusClassName?: string;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [scrambled, setScrambled] = useState<string>();

  useEffect(() => {
    const heading = headingRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!heading || motion.matches || typeof IntersectionObserver === "undefined") return;

    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.6) return;
      observer.disconnect();

      const start = performance.now();
      const update = () => {
        const elapsed = performance.now() - start;
        if (elapsed >= duration) {
          window.clearInterval(timer);
          setScrambled(undefined);
          return;
        }

        const revealed = Math.floor(text.length * elapsed / duration);
        setScrambled(text.replace(/[A-Za-z]/g, (letter, index: number) => {
          if (index < revealed) return letter;
          const glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
          return letter === letter.toLowerCase() ? glyph.toLowerCase() : glyph;
        }));
      };

      timer = window.setInterval(update, frameInterval);
      update();
    }, { threshold: 0.6 });

    const stopForReducedMotion = () => {
      if (!motion.matches) return;
      observer.disconnect();
      window.clearInterval(timer);
      setScrambled(undefined);
    };

    observer.observe(heading);
    motion.addEventListener("change", stopForReducedMotion);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      motion.removeEventListener("change", stopForReducedMotion);
    };
  }, [text]);

  const [lead, slashes, category, plus, detail] = (scrambled ?? text).split(/(\/\/|\+)/);

  return (
    <Heading ref={headingRef} id={id} className={className} aria-label={ariaLabel}>
      <span aria-hidden="true">
        {lead}{slashes && <span className={slashesClassName}>{slashes}</span>}{category}
        {plus && <span className={plusClassName}>{plus}</span>}{detail}
      </span>
    </Heading>
  );
}
