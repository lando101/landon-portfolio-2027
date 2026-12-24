"use client";

import { useState, useSyncExternalStore, type ReactElement } from "react";
import Carousel from "@/components/react-bits/Carousel";
import styles from "./case-study.module.css";

const mobileQuery = "(width < 640px)";

function subscribeToMobile(callback: () => void) {
  const query = window.matchMedia(mobileQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getMobileSnapshot() {
  return window.matchMedia(mobileQuery).matches;
}

export function CaseStudyCarousel({ label, slides, aspectRatio = 2, autoHeight = false, autoplay = false }: {
  label: string;
  slides: ReactElement[];
  aspectRatio?: number;
  autoHeight?: boolean;
  autoplay?: boolean;
}) {
  const [active, setActive] = useState(0);
  const mobile = useSyncExternalStore(subscribeToMobile, getMobileSnapshot, () => false);
  const peek = mobile ? 24 : 64;
  const baseWidth = autoHeight
    ? "min(100%, 1440px)"
    : `min(100%, max(240px, calc((100svh - 11.5rem) * ${aspectRatio} + ${peek * 2}px)))`;

  return (
    <div className={styles.highlightMaps} role="group" aria-label={label}>
      <Carousel
        items={slides.map((slide, index) => (
          <div className={styles.highlightSlide} key={slide.key ?? index} inert={index !== active}>
            {slide}
          </div>
        ))}
        baseWidth={baseWidth}
        aspectRatio={aspectRatio}
        autoHeight={autoHeight}
        peek={peek}
        radius={20}
        frame={false}
        effect="scale"
        indicator="bars"
        arrows
        autoplay={autoplay}
        autoplayDelay={4000}
        pauseOnHover
        loop
        theme="light"
        onChange={setActive}
      />
    </div>
  );
}
