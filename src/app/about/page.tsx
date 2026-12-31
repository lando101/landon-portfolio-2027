import {
  ArrowLeftIcon, BracketsAngleIcon, ChartLineUpIcon,
  HandshakeIcon, ShieldCheckIcon, StackIcon,
} from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { BackToTop } from "@/components/back-to-top";
import { ContactButton } from "@/components/contact-button";
import { ProjectSectionHeading } from "@/components/project-section-heading";
import AnimatedContent from "@/components/react-bits/AnimatedContent";
import { clearances, clients, employment, experienceStartLabel, yearsOfExperience, type ExperienceEntry } from "@/content/experience";
import intro from "@/components/case-study-intro.module.css";
import { HeroBackdrop } from "../hero-backdrop";
import { SocialLinks } from "../social-links";
import { ToolList } from "./tool-list";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About Me",
  description: "Meet Landon Messmer, a lead UX designer and front-end engineer in Arlington, Virginia. Learn how he designs government software and what he builds outside of work.",
  alternates: { canonical: "/about" },
};

const floatIn = {
  distance: 16,
  duration: 0.7,
  ease: "power2.out",
  threshold: 0.04,
  replayOnRevisit: true,
};

const abilities = [
  {
    title: "Design to development",
    Icon: BracketsAngleIcon,
    text: "I’ve been on both sides of a handoff. I organize Figma components the way I’d build them in HTML, then walk through the interactions with developers. A quick conversation can clear up what a static screen can’t show.",
  },
  {
    title: "Collaboration",
    Icon: HandshakeIcon,
    text: "Some of my best design conversations have been with people who were skeptical of UX. I bring users, developers, and product owners together around an early sketch so we can find out where we disagree and why.",
  },
  {
    title: "Scalable design",
    Icon: StackIcon,
    text: "What happens when a payment is missing, a name runs long, or a service is down? I design for those cases alongside the ideal one, so teams can reuse a component without having to solve the same problem twice.",
  },
  {
    title: "Communicating value",
    Icon: ChartLineUpIcon,
    text: "When I present a design to leadership, I start with a task someone struggled to finish. I pair what people told us with usage data to show where they got stuck and how we’ll know if a change helped.",
  },
];

const jobs = [
  ...employment,
  { period: "2015–2017", name: "James Madison University", detail: "IT Help Desk Lead", note: "Tier 3 IT support" },
];

const education = [
  { period: "2013–2017", name: "Computer Information Systems", detail: "James Madison University", note: "Major GPA: 3.89" },
];

async function ExperienceYears() {
  "use cache";
  cacheLife("hours");
  return `${yearsOfExperience(new Date())}+`;
}

function History({ id, title, entries }: { id: string; title: string; entries: ExperienceEntry[] }) {
  return (
    <section aria-labelledby={id} className={styles.history}>
      <ProjectSectionHeading id={id} className={styles.heading} text={`${title}.`} />
      <ul role="list" className={styles.entries}>
        {entries.map(({ name, period, detail, note }) => (
          <AnimatedContent as="li" className={styles.entry} key={name} {...floatIn}>
            <span className={`${styles.period} font-jetbrains`}>{period}</span>
            <div>
              <h3>{name}</h3>
              <p>{detail}</p>
              {note && <p className={styles.note}>{note}</p>}
            </div>
          </AnimatedContent>
        ))}
      </ul>
    </section>
  );
}

export default function About() {
  return (
    <div className={`${styles.page} font-funnel`}>
      <section aria-labelledby="about-title" className={intro.hero}>
        <div className={styles.backdrop}>
          <HeroBackdrop glyphOpacity={0} />
        </div>
        <div className="site-container site-container-wide">
          <Link className={intro.back} href="/"><ArrowLeftIcon aria-hidden /> Back</Link>
        </div>
        <AnimatedContent
          className={`site-container ${styles.intro}`}
          trigger="mount"
          distance={24}
          stagger={0.1}
          replayOnRevisit
        >
          <div className={styles.greeting}>
            <p className={`${styles.eyebrow} font-jetbrains`}>
              About me <span className="text-accent" aria-hidden>{"//"}</span> Arlington, VA
            </p>
            <h1 id="about-title" className="font-display">Hello, I’m Landon<span className="text-accent">.</span></h1>
            <p className={styles.lead}>
              I’m a lead UX designer and front-end engineer at Deloitte.
              I’ve spent <ExperienceYears /> years designing software for government agencies.
            </p>
          </div>
          <div className={`${intro.imageFrame} ${styles.portrait}`}>
            <Image
              src="/contact/landon-lightsaber.jpg"
              alt="Landon holding a purple lightsaber in front of the Millennium Falcon."
              width={683}
              height={1024}
              sizes="(min-width: 1176px) 360px, (min-width: 680px) 31vw, (min-width: 500px) 460px, 92vw"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <section className={styles.bio}>
            <h2>Recent work</h2>
            <p>
              Before joining the FDIC project, I led the redesign of the{" "}
              <Link href="/projects/sa-gov" prefetch={false}>StudentAid.gov dashboard</Link> and{" "}
              <Link href="/projects/aidan">Aidan</Link>, Federal Student Aid’s chatbot.
              I also contributed to the FAFSA form and built shared component libraries in Figma.
            </p>
            <div className="mt-4 -ml-1.5">
              <SocialLinks />
            </div>
          </section>
        </AnimatedContent>
      </section>

      <div className={`site-container ${styles.content}`}>
        <section aria-labelledby="abilities" className={styles.abilities}>
          <ProjectSectionHeading id="abilities" className={styles.heading} text="Skilled Up." />
          <AnimatedContent className={styles.skillGrid} {...floatIn}>
            <dl className={styles.impact} aria-label="Career highlights">
              <div>
                <dt>Years of experience</dt>
                <dd><ExperienceYears /><small>Started at Booz Allen in {experienceStartLabel}</small></dd>
              </div>
              <div>
                <dt>Government agencies</dt>
                <dd>8+<small>FDIC / ED / FBI / +5 more</small></dd>
              </div>
              <div>
                <dt>Certifications</dt>
                <dd>5<small>Claude / NN/g / +3 more</small></dd>
              </div>
              <div>
                <dt>People reached</dt>
                <dd>
                  <span aria-hidden="true">100M+</span>
                  <span className="sr-only">More than 100 million</span>
                  <small>StudentAid.gov / Aidan / and more</small>
                </dd>
              </div>
              <div className={styles.tools}>
                <dt>Tools</dt>
                <dd><ToolList /></dd>
              </div>
            </dl>
            <ul role="list" className={styles.skills}>
              {abilities.map(({ title, Icon, text }, index) => (
                <li key={title}>
                  <AnimatedContent {...floatIn} delay={index % 2 ? 0.06 : 0}>
                    <h3><span className={styles.icon}><Icon size={23} weight="duotone" aria-hidden /></span>{title}</h3>
                    <p>{text}</p>
                  </AnimatedContent>
                </li>
              ))}
            </ul>
          </AnimatedContent>
        </section>

        <section aria-labelledby="clearances" className={styles.history}>
          <ProjectSectionHeading id="clearances" className={styles.heading} text="Clearances." />
          <ul role="list" className={styles.entries}>
            {clearances.map(({ name, detail }) => (
              <AnimatedContent as="li" key={name} className={styles.clearance} {...floatIn}>
                <ShieldCheckIcon size={24} className="text-accent" aria-hidden />
                <div>
                  <h3>{name}</h3>
                  <p className={styles.note}>{detail}</p>
                </div>
              </AnimatedContent>
            ))}
          </ul>
        </section>
        <History id="clients" title="Clients" entries={clients} />
        <History id="employment" title="Career History" entries={jobs} />
        <History id="education" title="Education" entries={education} />

        <section className={styles.contact} aria-labelledby="contact">
          <h2 className={styles.heading} id="contact">Let’s build something that matters.</h2>
          <ContactButton label="Get in touch" />
        </section>
      </div>
      <BackToTop />
    </div>
  );
}
