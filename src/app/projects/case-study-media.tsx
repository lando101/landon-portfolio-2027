import { QuotesIcon } from "@phosphor-icons/react/ssr";
import Image, { type StaticImageData } from "next/image";
import FocusLens from "@/components/react-bits/FocusLens";
import { CaseStudyCarousel } from "./case-study-carousel";
import styles from "./case-study.module.css";

export function InterviewQuote({ children, attribution }: { children: string; attribution: string }) {
  return (
    <figure className={styles.quote}>
      <QuotesIcon weight="fill" aria-hidden />
      <blockquote>{children}</blockquote>
      <figcaption>{attribution}</figcaption>
    </figure>
  );
}

export function Gallery({ label, items }: {
  label: string;
  items: { image: StaticImageData; alt: string }[];
}) {
  return (
    <div className={styles.gallery}>
      <CaseStudyCarousel
        label={label}
        aspectRatio={Math.min(...items.map(({ image }) => image.width / image.height))}
        slides={items.map(({ image, alt }) => (
          <a className={styles.highlightMap} key={alt} href={image.src} target="_blank" rel="noopener noreferrer">
            <Image src={image} alt={alt} sizes="(min-width: 1440px) 1312px, 90vw" draggable={false} />
            <span className="sr-only">Open full-size image in a new tab</span>
          </a>
        ))}
      />
    </div>
  );
}

export function Artwork({ src, alt, narrow = false }: {
  src: StaticImageData;
  alt: string;
  narrow?: boolean;
}) {
  return (
    <a
      className={`site-container ${narrow ? "site-container-narrow" : ""} ${styles.art}`}
      href={src.src} target="_blank" rel="noopener noreferrer"
    >
      <Image src={src} alt={alt} sizes={narrow ? "(min-width: 870px) 800px, 92vw" : "(min-width: 1180px) 1080px, 92vw"} />
      <span className="sr-only">Open full-size image in a new tab</span>
    </a>
  );
}

export function ScreenLens({ image, alt, width }: {
  image: StaticImageData;
  alt: string;
  width: number;
}) {
  return (
    <div className={styles.screenLens}>
      <FocusLens
        key={image.src}
        src={image.src}
        alt={alt}
        width={width}
        aspectRatio={`${image.width} / ${image.height}`}
        radius={8}
        refraction={0}
        dispersion={0.3}
        zoom={1.6}
        diameter={190}
        showBadge={false}
      />
      <a href={image.src} target="_blank" rel="noopener noreferrer">
        View full size<span className="sr-only">: {alt} (opens in a new tab)</span>
      </a>
    </div>
  );
}
