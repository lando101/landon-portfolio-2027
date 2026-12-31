import { EnvelopeSimpleIcon, GithubLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react/ssr";
import { contactEmail } from "@/lib/site";
import styles from "./hero.module.css";

export function SocialLinks({ className = "", onClick }: { className?: string; onClick?: () => void }) {
  return (
    <div className={`${styles.socials} ${className}`.trim()}>
      <a
        href="https://www.linkedin.com/in/4921117/"
        onClick={onClick}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Landon Messmer on LinkedIn (opens in a new tab)"
      >
        <LinkedinLogoIcon aria-hidden size={20} weight="regular" />
      </a>
      <a
        href="https://github.com/lando101"
        onClick={onClick}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Landon Messmer on GitHub (opens in a new tab)"
      >
        <GithubLogoIcon aria-hidden size={20} weight="regular" />
      </a>
      <a href={`mailto:${contactEmail}`} aria-label="Email Landon Messmer" onClick={onClick}>
        <EnvelopeSimpleIcon aria-hidden size={20} weight="regular" />
      </a>
    </div>
  );
}
