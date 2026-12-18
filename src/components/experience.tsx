import Link from "next/link";
import { ProjectSectionHeading } from "./project-section-heading";
import AnimatedContent from "./react-bits/AnimatedContent";
import styles from "./experience.module.css";

const clearances = [
  { name: "Top Secret w/ SCI Eligibility", detail: "Active / DoD Sponsored / Summer 2023 Re-investigation" },
  { name: "Public Trust", detail: "Active / Ed Sponsored / Winter 2023 Investigation" },
];

const employment = [
  { period: "2022—Now", name: "Deloitte Digital", detail: "Studio Senior" },
  { period: "2018—2022", name: "Booz Allen Hamilton", detail: "Staff Technologist" },
  { period: "May—Aug '17", name: "NGA", detail: "Web Design Internship" },
];

const clients = [
  { period: "2025—Now", name: "FDIC", detail: "Lead UX Designer and Front-end Engineer" },
  { period: "2022—2025", name: "Department of Education / FSA", detail: "Lead UX Interaction Designer" },
  { period: "2022—2022", name: "State of Texas", detail: "Front-End Developer" },
  { period: "2022—2022", name: "Army", detail: "UX Designer" },
  { period: "2021—2022", name: "Internal Booz Allen Hamilton", detail: "Lead UX Designer" },
  { period: "2020—2021", name: "DIA", detail: "Lead UX Designer" },
  { period: "2018—2020", name: "FBI / DoJ", detail: "Lead UX Designer" },
];

function GroupHeading({ id, title }: { id: string; title: string }) {
  return (
    <ProjectSectionHeading
      as="h3"
      id={id}
      className={`${styles.groupHeading} font-jetbrains`}
      text={`// ${title.toUpperCase()}`}
      ariaLabel={title}
      slashesClassName={styles.slashes}
    />
  );
}

function HistoryGroup({ id, title, entries }: {
  id: string;
  title: string;
  entries: typeof employment;
}) {
  return (
    <section aria-labelledby={id}>
      <GroupHeading id={id} title={title} />
      <ul className={styles.entries} role="list">
        {entries.map(({ period, name, detail }) => (
          <li key={name} className={styles.datedEntry}>
            <span className={styles.period}>{period}</span>
            <div>
              <p className={styles.entryName}>{name}</p>
              <p className={styles.detail}>{detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className={`${styles.section} font-funnel`}>
      <h2 id="experience-title" className={styles.heading}>Industry Proven Experience.</h2>
      <p className={styles.subtitle}>Ready to solve problems now.</p>

      <AnimatedContent
        className={styles.columns}
        distance={40}
        duration={1}
        ease="expo.out"
        stagger={0.18}
        once
      >
        <section aria-labelledby="experience-clearances">
          <GroupHeading id="experience-clearances" title="Clearances" />
          <ul className={styles.entries} role="list">
            {clearances.map(({ name, detail }) => (
              <li key={name}>
                <p className={styles.entryName}>{name}</p>
                <p className={styles.detail}>{detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <HistoryGroup id="experience-employment" title="Employment" entries={employment} />
        <HistoryGroup id="experience-clients" title="Clients" entries={clients} />
      </AnimatedContent>

      <div className={styles.actions}>
        <Link href="/about" className={styles.about}>About me</Link>
      </div>
    </section>
  );
}
