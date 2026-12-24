import { ArrowSquareOutIcon, EnvelopeSimpleIcon, MapPinIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { contactEmail } from "@/lib/site";
import { ButtonMagnet, ContactButton } from "./contact-button";
import AnimatedContent from "./react-bits/AnimatedContent";
import Grainient from "./react-bits/Grainient";
import buttonStyles from "./cta-buttons.module.css";
import styles from "./join-forces.module.css";

const contactDetails = [
  { label: "Call me", value: "(412) 360-4941", href: "tel:+14123604941", icon: PhoneIcon },
  { label: "Email me", value: contactEmail, href: `mailto:${contactEmail}`, icon: EnvelopeSimpleIcon },
  { label: "Based in", value: "Virginia", icon: MapPinIcon },
];

export function JoinForces() {
  return (
    <section id="join-forces" aria-labelledby="join-forces-title" className={`${styles.section} font-funnel`}>
      <div className={`site-container site-container-wide ${styles.panel}`}>
        <div className={styles.gradientBackdrop} aria-hidden="true">
          <Grainient
            colors={["#769b8c", "#10b981", "#6ee7b7", "#8dc7db", "#7199c2"]}
            angle={245}
            bands={1}
            speed={0.45}
            flow={0.7}
            scale={1.1}
            softness={0.9}
            silk={0.25}
            grainAmount={0.06}
            grainSize={1.3}
            grainAnimated
            variation={14}
            stir={0.4}
            clickSwirl={false}
            lightMode
            dpr={1}
          />
        </div>
        <div className={styles.copy}>
          <AnimatedContent className={styles.intro} distance={32} duration={0.9} ease="power2.out" threshold={0.2} stagger={0.12} once>
            <h2 id="join-forces-title" className={styles.heading}>Let&apos;s <span>Join Forces</span>.</h2>
            <p className={styles.description}>
              Have a project in mind or a question about my work? I&apos;d love to hear from you.
              I typically respond within <strong>48 hours</strong>.
            </p>
          </AnimatedContent>

          <AnimatedContent
            as="ul"
            className={styles.details}
            role="list"
            distance={32}
            duration={0.9}
            ease="power2.out"
            threshold={0.2}
            stagger={0.12}
            once
          >
            {contactDetails.map(({ label, value, href, icon: Icon }) => (
              <li key={label} className={styles.detail}>
                <span className={styles.icon}><Icon size={24} weight="regular" aria-hidden="true" /></span>
                <div className={styles.detailCopy}>
                  <p className={styles.label}>{label}</p>
                  {href ? <a href={href}>{value}</a> : <p>{value}</p>}
                </div>
              </li>
            ))}
          </AnimatedContent>

          <AnimatedContent
            className={styles.contactReveal}
            distance={32}
            duration={0.9}
            ease="power2.out"
            threshold={0.2}
            stagger={0.12}
            once
          >
            <ContactButton label="Get in touch" />
            <ButtonMagnet>
              <button type="button" className={buttonStyles.secondary} disabled>
                Download resume
              </button>
            </ButtonMagnet>
            <div className={styles.socialLinks}>
              <a
                className={styles.socialLink}
                href="https://www.linkedin.com/in/4921117/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit LinkedIn (opens in a new tab)"
              >
                Visit LinkedIn <ArrowSquareOutIcon size={16} weight="regular" aria-hidden="true" />
              </a>
              <a
                className={styles.socialLink}
                href="https://github.com/lando101"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GitHub (opens in a new tab)"
              >
                Visit GitHub <ArrowSquareOutIcon size={16} weight="regular" aria-hidden="true" />
              </a>
            </div>
          </AnimatedContent>
        </div>

        <AnimatedContent
          className={styles.artwork}
          distance={32}
          duration={0.9}
          ease="power2.out"
          threshold={0.45}
          once
        >
          <Image
            src="/contact/landon-lightsaber.jpg"
            alt="Landon holding a lightsaber in front of an aircraft."
            width={683}
            height={1024}
            sizes="(min-width: 1100px) 370px, (min-width: 640px) 40vw, (min-width: 460px) 360px, 82vw"
          />
        </AnimatedContent>
      </div>
    </section>
  );
}
