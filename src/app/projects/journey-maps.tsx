"use client";

import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { StaticImageData } from "next/image";
import { CaseStudyCarousel } from "./case-study-carousel";
import styles from "./case-study.module.css";

type JourneyMap = { image: StaticImageData; title: string };

export function HighlightsJourneyMaps({ maps }: { maps: JourneyMap[] }) {
  // Use the widest map so every slide fits the same height without vertical letterboxing.
  const aspectRatio = Math.max(1, ...maps.map(({ image }) => image.width / image.height));

  return (
    <CaseStudyCarousel
      label="Journey maps"
      aspectRatio={aspectRatio}
      autoplay
      slides={maps.map(({ image, title }) => (
        <a className={styles.highlightMap} key={title} href={image.src} target="_blank" rel="noopener noreferrer">
          <Image src={image} alt={title} sizes="(max-width: 640px) 85vw, 90vw" draggable={false} />
          <span className="sr-only">Open full-size map in a new tab</span>
        </a>
      ))}
    />
  );
}

export function JourneyMaps({ maps }: { maps: JourneyMap[] }) {
  const [viewport, carousel] = useEmblaCarousel({
    loop: true,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!carousel) return;
    const select = () => setActive(carousel.selectedScrollSnap());
    carousel.on("select", select);
    return () => { carousel.off("select", select); };
  }, [carousel]);

  return (
    <div className={`site-container ${styles.maps}`} role="group" aria-label="Journey maps" aria-roledescription="carousel">
      <div ref={viewport} className="relative overflow-hidden">
        <div className="flex touch-pan-y">
          {maps.map(({ image, title }, index) => (
            <a key={title} href={image.src} target="_blank" rel="noopener noreferrer"
              className="flex shrink-0 basis-full items-center justify-center p-2 focus-visible:-outline-offset-4"
              inert={index !== active}>
              <Image src={image} alt={title} sizes="(min-width: 1180px) 1080px, 92vw" />
              <span className="sr-only">Open full-size map in a new tab</span>
            </a>
          ))}
        </div>
      </div>
      <div className={styles.controls}>
        <button aria-label="Previous journey map" onClick={() => carousel?.scrollPrev()}><CaretLeftIcon /></button>
        <span aria-live="polite">{active + 1} / {maps.length} · {maps[active].title}</span>
        <button aria-label="Next journey map" onClick={() => carousel?.scrollNext()}><CaretRightIcon /></button>
      </div>
    </div>
  );
}
