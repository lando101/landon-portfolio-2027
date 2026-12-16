import Image from "next/image";
import Link from "next/link";
import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/project-card";
import { ContactCta } from "@/components/contact-cta";
import { Organizations } from "@/components/organizations";
import { PersonalProjects } from "@/components/personal-projects";
import styles from "./hero.module.css";

export default function Home() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="home-hero-title">
        <div className={styles.inner}>
          <div className={styles.copy}>
            <p className={`${styles.eyebrow} font-jetbrains`}>
              Landon Messmer <span className="text-[#10b981]">{"//"}</span> Lead UX Designer
            </p>
            <h1 id="home-hero-title" className={`${styles.headline} font-display`}>
              Rethinking Government Software.
            </h1>
            <p className={`${styles.description} font-funnel`}>
              Top Secret SCI cleared designer dedicated to creating world class
              interactions for America&apos;s leading agencies.
            </p>
            <div className={`${styles.actions} font-funnel`}>
              <a href="https://landonux.com/contact-me" className={styles.primary}>
                Let&apos;s Team Up!
                <svg aria-hidden="true" viewBox="0 0 256 256" className={styles.arrow}>
                  <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z" />
                </svg>
              </a>
              <Link href="/about" className={styles.secondary}>
                About Me
              </Link>
            </div>
          </div>
          <div className={styles.portraitColumn}>
            <Image
              src="/landon-portrait.jpg"
              alt="Black-and-white portrait of Landon Messmer"
              width={800}
              height={800}
              sizes="(min-width: 1474px) 335px, (min-width: 864px) 280px, (min-width: 810px) 33vw, 0px"
              className={styles.portrait}
            />
          </div>
        </div>
      </section>

      <Organizations />

      <section
        id="work"
        aria-labelledby="work-title"
        className="mx-auto flex w-full max-w-[460px] scroll-mt-5 flex-col gap-8 px-4 pb-16 pt-8 min-[810px]:max-w-[848px] min-[810px]:px-6 min-[1474px]:max-w-[1196px] min-[1474px]:gap-12 min-[1474px]:px-12 min-[1474px]:pt-16"
      >
        <h2 id="work-title" className="font-jetbrains text-[14px] font-normal leading-snug text-[#4b5563] min-[810px]:text-[16px] min-[1474px]:text-[22px]">
          PROJECTS <span className="text-[#10b981]">{"//"}</span> FEDERAL{" "}
          <span className="text-[#71717a]">+</span> COMMERCIAL
        </h2>
        <div className="grid gap-12 min-[1474px]:gap-16">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <PersonalProjects />

      <div className="mx-auto w-full max-w-5xl px-6">
        {/* About teaser */}
        <section className="mb-12 rounded-xl border border-line bg-surface p-8 md:p-10">
          <h2 className="text-2xl font-bold tracking-tight">
            Design that people can actually use
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">
            I pair hands-on research with pragmatic craft: I prototype early, test
            with real people, and ship interfaces that hold up in the wild.
          </p>
          <Link
            href="/about"
            className="mt-5 inline-block font-medium text-accent transition hover:text-accent-dark"
          >
            More about me
          </Link>
        </section>

        {/* Closing CTA */}
        <section className="pb-20">
          <ContactCta
            heading="Let's work together"
            body="I'm open to senior UX roles and civic-tech collaborations. Tell me what you're building."
            subject="Portfolio inquiry"
          />
        </section>
      </div>
    </>
  );
}
