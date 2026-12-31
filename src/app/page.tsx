import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/content/projects";
import { siteDescription, siteName, siteTitle, siteUrl } from "@/lib/site";
import { ProjectCard } from "@/components/project-card";
import { Certifications } from "@/components/certifications";
import { ButtonMagnet, ContactButton } from "@/components/contact-button";
import { Experience } from "@/components/experience";
import { JoinForces } from "@/components/join-forces";
import { Organizations } from "@/components/organizations";
import { PersonalProjects } from "@/components/personal-projects";
import { Testimonials } from "@/components/testimonials";
import { ProjectSectionHeading } from "@/components/project-section-heading";
import AnimatedContent from "@/components/react-bits/AnimatedContent";
import ProfileCard from "@/components/react-bits/ProfileCard";
import ScrollStack, { ScrollStackItem } from "@/components/react-bits/ScrollStack";
import TextType from "@/components/react-bits/TextType";
import buttonStyles from "@/components/cta-buttons.module.css";
import { HeroBackdrop } from "./hero-backdrop";
import { SocialLinks } from "./social-links";
import styles from "./hero.module.css";
import projectStyles from "./home-projects.module.css";

const heroHeadline = "Rethinking Government Software.";
const heroPortrait = "/landon-hero-1196-4.png";
const socialPreview = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Landon Messmer’s portfolio hero, Rethinking Government Software, with his portrait and emerald ASCII background.",
};

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName,
    title: siteTitle,
    description: siteDescription,
    images: [socialPreview],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [socialPreview],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: siteName,
      description: siteDescription,
      publisher: { "@id": `${siteUrl}/#landon` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#landon`,
      name: "Landon Messmer",
      jobTitle: "Lead UX Designer and Front-End Engineer",
      url: `${siteUrl}/`,
      image: `${siteUrl}/landon-portrait.jpg`,
      sameAs: ["https://www.linkedin.com/in/4921117/", "https://github.com/lando101"],
    },
  ],
};

export default function Home() {
  const socialLinks = <SocialLinks />;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <section className={styles.hero} aria-labelledby="home-hero-title">
        <HeroBackdrop />
        <div className={`site-container ${styles.inner}`}>
          <div className={styles.copy}>
            <AnimatedContent
              distance={28}
              duration={0.85}
              ease="power2.out"
              stagger={0.12}
              trigger="mount"
              once
            >
              <p className={`${styles.eyebrow} font-jetbrains`}>
                <span className={styles.mobilePortrait}>
                  <Image src={heroPortrait} alt="" width={76} height={76} sizes="154px" />
                </span>
                <span>
                  <span className={styles.name}>Landon Messmer</span>{" "}
                  <span className="hidden text-accent md:inline" aria-hidden="true">{"//"}</span>{" "}
                  Lead UX Designer<span className={styles.extendedRole}> &amp; Front-End Engineer</span>
                </span>
              </p>
              <h1 id="home-hero-title" className={`${styles.headline} font-display`} aria-label={heroHeadline}>
                <span className={styles.headlineFallback} aria-hidden="true">{heroHeadline}</span>
                <TextType
                  as="span"
                  className={styles.headlineTyping}
                  text={heroHeadline}
                  typingSpeed={45}
                  initialDelay={220}
                  cursorStyle="underscore"
                  cursorColor="var(--color-accent)"
                  cursorBlinkDuration={0.65}
                  cursorBlinkCount={3}
                  loop={false}
                  aria-hidden="true"
                />
              </h1>
              <p className={`${styles.description} font-funnel`}>
                Top Secret SCI cleared designer dedicated to creating world class
                interactions for America&apos;s leading agencies.
              </p>
            </AnimatedContent>
            <AnimatedContent
              className={`${styles.actions} font-funnel`}
              distance={28}
              duration={0.85}
              ease="power2.out"
              delay={0.36}
              stagger={0.12}
              trigger="mount"
              once
            >
              <ContactButton label="Let's build together" />
              <ButtonMagnet>
                <Link href="/about" className={buttonStyles.secondary}>
                  About me
                </Link>
              </ButtonMagnet>
            </AnimatedContent>
          </div>
          <AnimatedContent
            className={styles.portraitColumn}
            distance={32}
            duration={0.95}
            ease="power2.out"
            delay={0.2}
            trigger="mount"
            once
          >
            <ProfileCard
              avatarUrl={heroPortrait}
              iconUrl="/profile-icon-pattern.png"
              backdropColor="#181818"
              name="Landon Messmer"
              title="Lead UX Designer @ Deloitte"
              theme="light"
              radius={18}
              holo={0.85}
              glare={0.2}
              tiltStrength={10}
              parallax={10}
              intro={true}
              showUserInfo={false}
              footer={socialLinks}
              className={`${styles.portrait} font-funnel`}
            />
            <div className={styles.mobileSocials}>{socialLinks}</div>
          </AnimatedContent>
        </div>
      </section>

      <Organizations />

      <section
        id="work"
        aria-labelledby="work-title"
        className={`site-container ${projectStyles.section} flex scroll-mt-5 flex-col`}
      >
        <ProjectSectionHeading
          id="work-title"
          className={`${projectStyles.heading} font-jetbrains font-medium leading-snug text-[#3f3f46]`}
          text="SELECTED PROJECTS // FEDERAL + COMMERCIAL"
          slashesClassName="text-accent"
          plusClassName="text-[#71717a]"
        />
        <ScrollStack
          className={projectStyles.stack}
          useWindowScroll
          equalHeight
          smoothScroll={false}
          stackPosition={80}
          itemDistance={82}
          itemStackDistance={16}
          itemScale={0.025}
          baseScale={0.9}
          dimAmount={0.12}
          holdDistance={96}
        >
          {projects.map((project) => (
            <ScrollStackItem key={project.slug} itemClassName={projectStyles.item} showShade={false}>
              <ProjectCard project={project} />
            </ScrollStackItem>
          ))}
        </ScrollStack>
        <p className={`${projectStyles.disclaimer} font-funnel`}>
          Case studies, design artifacts, and images have been recreated for this portfolio.
          Some product names and details have been changed to protect client confidentiality.
        </p>
      </section>

      <Testimonials />

      <Experience />

      <Certifications />

      <PersonalProjects />

      <JoinForces />
    </>
  );
}
