"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./organizations.module.css";

const organizations = [
  { name: "Deloitte Digital", logo: "deloitte-digital", href: "https://www.deloittedigital.com/us/en.html" },
  { name: "Booz Allen Hamilton", logo: "booz-allen", href: "https://www.boozallen.com/" },
  { name: "Federal Bureau of Investigation", logo: "fbi", href: "https://www.fbi.gov/" },
  { name: "U.S. Department of Justice", logo: "justice", href: "https://www.justice.gov/" },
  { name: "U.S. Army", logo: "army", href: "https://www.army.mil/" },
  { name: "National Geospatial-Intelligence Agency", logo: "nga", href: "https://www.nga.mil/" },
  { name: "Defense Intelligence Agency", logo: "dia", href: "https://www.dia.mil/" },
  { name: "Federal Student Aid", logo: "federal-student-aid", href: "https://studentaid.gov/" },
  { name: "U.S. Department of Education", logo: "education", href: "https://www.ed.gov/" },
  { name: "Deloitte", logo: "deloitte", href: "https://www.deloitte.com/us/en.html" },
];

const logosPerMobileRow = 5;
const revealThreshold = 0.25;

export function Organizations() {
  const logosRef = useRef<HTMLUListElement>(null);
  const [hasRevealed, setHasRevealed] = useState(false);

  useEffect(() => {
    const logos = logosRef.current;
    if (!logos || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= revealThreshold) {
        setHasRevealed(true);
        observer.disconnect();
      }
    }, { threshold: revealThreshold });

    observer.observe(logos);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`${styles.section} font-funnel`} aria-labelledby="organizations-title">
      <h2 id="organizations-title" className={styles.heading}>Organizations Trust Me.</h2>
      <p className={styles.subtitle}>Trusted with America&apos;s top missions.</p>

      <ul ref={logosRef} className={styles.logos} role="list" data-revealed={hasRevealed}>
        {organizations.map(({ name, logo, href }, index) => (
          <li
            key={logo}
            className={styles.item}
            style={{
              "--desktop-offset": (organizations.length - 1) / 2 - index,
              "--mobile-offset": (logosPerMobileRow - 1) / 2 - (index % logosPerMobileRow),
            } as CSSProperties}
          >
            <a className={styles.link} href={href}>
              <Image
                src={`/organizations/${logo}.png`}
                alt={name}
                width={112}
                height={112}
                sizes="(min-width: 1040px) 112px, (min-width: 640px) 10.8vw, 64px"
                className={styles.logo}
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
