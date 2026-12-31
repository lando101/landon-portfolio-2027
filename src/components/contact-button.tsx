import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";
import BorderGlow from "./react-bits/BorderGlow";
import Magnet from "./react-bits/Magnet";
import ShinyText from "./react-bits/ShinyText";
import styles from "./cta-buttons.module.css";

export function ButtonMagnet({ children }: { children: ReactNode }) {
  return (
    <Magnet padding={24} magnetStrength={7} maxOffset={8} spring={{ damping: 24 }}>
      {children}
    </Magnet>
  );
}

export function ContactButton({ label, className = "", onClick }: {
  label: string;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <ButtonMagnet>
      <BorderGlow
        className={styles.primaryGlow}
        backgroundColor="#27272a"
        borderRadius={100}
        edgeSensitivity={18}
        glowRadius={18}
        glowColor="157 76 68"
        glowIntensity={0.8}
        colors={["#34d399", "#a7f3d0", "#0f766e"]}
      >
        <a href="https://landonux.com/contact-me" className={`${styles.primary} ${className}`.trim()} onClick={onClick}>
          <ShinyText
            text={label}
            className={styles.primaryText}
            color="#6ee7b7"
            shineColor="#ecfdf5"
            speed={2.1}
            delay={2.8}
            direction="right"
            shineWidth={46}
          />
          <ArrowRightIcon aria-hidden size={22} weight="bold" className={styles.arrow} />
        </a>
      </BorderGlow>
    </ButtonMagnet>
  );
}
