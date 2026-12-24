"use client";

import { DotsSixVerticalIcon } from "@phosphor-icons/react";
import Image, { type StaticImageData } from "next/image";
import { useState, type CSSProperties, type ReactElement } from "react";
import { ScreenLens } from "../case-study-media";
import styles from "./dashboard.module.css";
import { CaseStudyCarousel } from "../case-study-carousel";

export function ComponentReview({ slides }: { slides: ReactElement[] }) {
  return <CaseStudyCarousel label="Existing components" slides={slides} autoHeight />;
}

type ComparisonImage = { image: StaticImageData; alt: string; label: string };
type ComparisonPair = { before: Omit<ComparisonImage, "label">; after: Omit<ComparisonImage, "label"> };

function ImageReveal({ before, after, label, component = false, initialPosition = 50 }: {
  before: ComparisonImage;
  after: ComparisonImage;
  label: string;
  component?: boolean;
  initialPosition?: number;
}) {
  const [position, setPosition] = useState(initialPosition);
  const afterRatio = after.image.width / after.image.height;
  const aspectRatio = component ? Math.min(afterRatio, before.image.width / before.image.height) : afterRatio;
  const sizes = "(min-width: 810px) 510px, 92vw";

  return (
    <div className={styles.comparison}>
      <div
        className={`${styles.comparisonStage}${component ? " " + styles.componentComparisonStage : ""}`}
        style={{ "--comparison-position": `${position}%`, aspectRatio } as CSSProperties}
      >
        <Image className={styles.comparisonAfter} src={after.image} alt={after.alt} sizes={sizes} draggable={false} />
        <Image className={styles.comparisonBefore} src={before.image} alt={before.alt} sizes={sizes} draggable={false} />
        <div className={`${styles.comparisonLabel} ${styles.comparisonLabelBefore}`} aria-hidden="true"
          style={{ opacity: Math.max(0, Math.min(1, (position - 20) / 15)) }}>{before.label}</div>
        <div className={`${styles.comparisonLabel} ${styles.comparisonLabelAfter}`} aria-hidden="true"
          style={{ opacity: Math.max(0, Math.min(1, (80 - position) / 15)) }}>{after.label}</div>
        <div className={styles.comparisonDivider} aria-hidden="true" />
        <div className={styles.comparisonHandle} aria-hidden="true"><DotsSixVerticalIcon size={22} weight="bold" /></div>
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          aria-label={label}
          aria-valuetext={`${position}% ${before.label}, ${100 - position}% ${after.label}`}
          onChange={event => setPosition(Number(event.target.value))}
          onKeyDown={event => {
            const direction = event.key === "ArrowLeft" || event.key === "ArrowDown" ? -1 :
              event.key === "ArrowRight" || event.key === "ArrowUp" ? 1 : 0;
            if (!direction) return;
            event.preventDefault();
            setPosition(current => Math.max(0, Math.min(100, current + direction * (event.shiftKey ? 10 : 2))));
          }}
        />
      </div>
    </div>
  );
}

export function Comparison({ low, high }: { low: StaticImageData; high: StaticImageData }) {
  return (
    <figure>
      <ImageReveal
        before={{ image: low, alt: "Low-fidelity dashboard layout", label: "Lo-Fi Layout" }}
        after={{ image: high, alt: "High-fidelity dashboard", label: "Hi-Fi" }}
        label="Compare low- and high-fidelity layouts"
      />
      <figcaption>Drag the slider to compare the wireframe with the detailed design.</figcaption>
    </figure>
  );
}

export function ComponentComparison({ name, before, after }: ComparisonPair & { name: string }) {
  return (
    <figure>
      <ImageReveal
        before={{ ...after, label: "New" }}
        after={{ ...before, label: "Old" }}
        label={`Compare old and new versions of ${name}`}
        component
        initialPosition={60}
      />
    </figure>
  );
}

type Variation = { title: string; description: string; image: StaticImageData };

export function Variations({ options }: { options: Variation[] }) {
  const [active, setActive] = useState(1);
  const { title, description, image } = options[active];
  return (
    <div className={styles.variations}>
      <div role="group" aria-label="Dashboard variations">
        <span>Variations</span>
        {options.map((option, index) => (
          <button key={option.title} aria-pressed={active === index} onClick={() => setActive(index)}>
            {option.title}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <h4>{title}</h4>
        <p>{description}</p>
        <ScreenLens image={image} alt={title + " dashboard"} width={750} />
      </div>
    </div>
  );
}
