"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import AnimatedContent from "./react-bits/AnimatedContent";
import Magnet from "./react-bits/Magnet";
import PillNav from "./react-bits/PillNav";
import TargetCursor from "./react-bits/TargetCursor";
import styles from "./organizations.module.css";

const tabs = [
  { id: "all", label: "All" },
  { id: "government", label: "Government" },
  { id: "private", label: "Private" },
] as const;

type Tab = (typeof tabs)[number]["id"];

const sectorItems = tabs.map(({ label }) => ({ label }));

const organizations = [
  { name: "Federal Deposit Insurance Corporation", acronym: "FDIC", logo: "fdic", href: "https://www.fdic.gov/", sector: "government" },
  { name: "Federal Student Aid", acronym: "FSA", logo: "federal-student-aid", href: "https://studentaid.gov/", sector: "government" },
  { name: "U.S. Department of Education", acronym: "ED", logo: "education", href: "https://www.ed.gov/", sector: "government" },
  { name: "Federal Bureau of Investigation", acronym: "FBI", logo: "fbi", href: "https://www.fbi.gov/", sector: "government" },
  { name: "U.S. Department of Justice", acronym: "DOJ", logo: "justice", href: "https://www.justice.gov/", sector: "government" },
  { name: "U.S. Army", logo: "army", href: "https://www.army.mil/", sector: "government" },
  { name: "Defense Intelligence Agency", acronym: "DIA", logo: "dia", href: "https://www.dia.mil/", sector: "government" },
  { name: "National Geospatial-Intelligence Agency", acronym: "NGA", logo: "nga", href: "https://www.nga.mil/", sector: "government" },
  { name: "Deloitte", logo: "deloitte", href: "https://www.deloitte.com/us/en.html", sector: "private" },
  { name: "Booz Allen", logo: "booz-allen", href: "https://www.boozallen.com/", sector: "private" },
];

export function Organizations() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<Tab>("all");

  function handleTabKey(event: KeyboardEvent<HTMLDivElement>) {
    const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button"));
    const current = buttons.findIndex(button => button === event.target);
    if (current < 0) return;

    let next: number;
    switch (event.key) {
      case "ArrowLeft": next = (current + buttons.length - 1) % buttons.length; break;
      case "ArrowRight": next = (current + 1) % buttons.length; break;
      case "Home": next = 0; break;
      case "End": next = buttons.length - 1; break;
      default: return;
    }

    event.preventDefault();
    const button = buttons[next];
    button.focus();
    button.click();
  }

  return (
    <section ref={sectionRef} id="organizations" className={`site-container site-container-narrow ${styles.section} font-funnel`} aria-labelledby="organizations-title">
      <TargetCursor
        container={sectionRef}
        targetSelector={`.${styles.logo}`}
        excludeSelector=".pill-nav"
        hideDefaultCursor
        spinDuration={0}
        hoverDuration={0.35}
        size={30}
        cornerSize={12}
        thickness={1.5}
        padding={8}
      />
      <h2 id="organizations-title" className={`${styles.heading} font-display`}>Who I’ve Worked With.</h2>
      <p className={styles.subtitle}>Trusted with some of America’s most critical services.</p>

      <div className={styles.sectorNav} onKeyDown={handleTabKey}>
        <PillNav
          items={sectorItems}
          ariaLabel="Organization sector"
          theme="light"
          layout="joined"
          size="lg"
          surface="solid"
          itemStyle="plain"
          hoverEffect="glide"
          indicator="dot"
          collapse="never"
          intro={false}
          barColor="#ffffff"
          style={{ "--pn-shadow": "0 4px 14px rgb(24 24 27 / 7%)" } as CSSProperties}
          highlightColor="#18181b"
          textColor="#4b5563"
          onItemClick={(_, index) => setActiveTab(tabs[index].id)}
        />
      </div>

      <AnimatedContent
        as="ul"
        className={styles.logos}
        role="list"
        distance={40}
        duration={1}
        ease="expo.out"
        stagger={0.08}
        once
      >
        {organizations.map(({ name, acronym, logo, href, sector }) => (
          <li
            key={logo}
            className={styles.item}
            data-muted={activeTab !== "all" && sector !== activeTab}
          >
            <a className={styles.link} href={href} aria-label={acronym ? `${acronym}, ${name}` : undefined}>
              <div className={styles.linkContent}>
                <Magnet
                  padding={32}
                  magnetStrength={9}
                  maxOffset={9}
                  spring={{ damping: 24 }}
                >
                  <Image
                    src={`/organizations/${logo}.png`}
                    alt=""
                    width={104}
                    height={104}
                    sizes="(min-width: 720px) 104px, 80px"
                    className={styles.logo}
                    data-cursor-label={`Visit ${acronym ?? name}`}
                  />
                </Magnet>
                <span className="font-jetbrains">{acronym ?? name}</span>
              </div>
            </a>
          </li>
        ))}
      </AnimatedContent>
    </section>
  );
}
