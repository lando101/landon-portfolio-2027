import Image from "next/image";
import styles from "./case-study-intro.module.css";

export function CaseStudyHeroImage({
  src,
  alt,
  width,
  height,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <div className={`${styles.imageFrame} ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 810px) 540px, 92vw"
        loading="eager"
        fetchPriority="high"
        style={{ aspectRatio: `${width} / ${height}` }}
      />
    </div>
  );
}
