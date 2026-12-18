import { EnvelopeSimpleIcon, GithubLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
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
import GradientASCII from "@/components/react-bits/GradientASCII";
import ProfileCard from "@/components/react-bits/ProfileCard";
import ScrollStack, { ScrollStackItem } from "@/components/react-bits/ScrollStack";
import TextType from "@/components/react-bits/TextType";
import buttonStyles from "@/components/cta-buttons.module.css";
import styles from "./hero.module.css";
import projectStyles from "./home-projects.module.css";

const heroHeadline = "Rethinking Government Software.";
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
  const socialLinks = (
    <div className={styles.socials}>
      <a
        href="https://www.linkedin.com/in/4921117/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Landon Messmer on LinkedIn (opens in a new tab)"
      >
        <LinkedinLogoIcon aria-hidden size={20} weight="regular" />
      </a>
      <a
        href="https://github.com/lando101"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Landon Messmer on GitHub (opens in a new tab)"
      >
        <GithubLogoIcon aria-hidden size={20} weight="regular" />
      </a>
      <a href="mailto:landon.messmerjmu@gmail.com" aria-label="Email Landon Messmer">
        <EnvelopeSimpleIcon aria-hidden size={20} weight="regular" />
      </a>
    </div>
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <section className={styles.hero} aria-labelledby="home-hero-title">
        <div className={styles.backdrop} aria-hidden="true">
          <GradientASCII
            className={styles.ascii}
            colors={["#769b8c", "#9bc9af", "#b7ddcf", "#d4ebef"]}
            cellSize={18}
            density={0.76}
            glyphOpacity={0.74}
            gradientOpacity={0.48}
            softness={0.72}
            flow={0.9}
            speed={1.05}
            flicker={0.1}
            glow={0}
            grain={0}
            mouseInteraction={false}
            clickEffect="none"
            intro
            lightMode
            dpr={1}
          />
        </div>
        <div className={styles.inner}>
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
                Landon Messmer <span className="text-[#10b981]">{"//"}</span> Lead UX Designer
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
                  cursorColor="#1e7a55"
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
                  About Me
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
              avatarUrl="/landon-portrait-cutout.png"
              iconUrl="/profile-icon-pattern.png"
              backdropColor="#181818"
              name="Landon Messmer"
              title="Lead UX Designer @ Deloitte"
              theme="light"
              radius={18}
              holo={0.5}
              glare={0.3}
              tiltStrength={8}
              parallax={6}
              intro={false}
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
        className="mx-auto flex w-full max-w-[460px] scroll-mt-5 flex-col gap-8 px-4 pb-16 pt-8 min-[810px]:max-w-[848px] min-[810px]:px-6 min-[1474px]:max-w-[1196px] min-[1474px]:gap-12 min-[1474px]:px-12 min-[1474px]:pt-16"
      >
        <ProjectSectionHeading
          id="work-title"
          className="font-jetbrains text-[14px] font-normal leading-snug text-[#4b5563] min-[810px]:text-[16px] min-[1474px]:text-[22px]"
          text="AVAILABLE PROJECTS // FEDERAL + COMMERCIAL"
          slashesClassName="text-[#10b981]"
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
          Case studies, artifacts, and images shown here have been recreated for this portfolio.
          Product names and certain details in some case studies have been modified to protect client confidentiality.
        </p>
      </section>

      <PersonalProjects />

      <Testimonials />

      <Experience />

      <Certifications />

      <JoinForces />
    </>
  );
}
