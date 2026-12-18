import type { ReactNode } from "react";
import Magnet from "./react-bits/Magnet";
import SpotlightCard from "./react-bits/SpotlightCard";
import styles from "./project-card-effects.module.css";

export function ProjectCardEffects({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  return (
    <Magnet
      hoverOnly
      padding={0}
      magnetStrength={45}
      maxOffset={4}
      spring={{ damping: 24 }}
      style={{ display: "grid", width: "100%" }}
      innerClassName={styles.inner}
    >
      <SpotlightCard
        className={`${styles.spotlight} ${className}`}
        theme="light"
        spotlightColor="#18181b"
        spotlightSize={480}
        intensity={0.1}
        softness={1}
        borderGlow={0.85}
        borderGlowColor="#52525b"
        proximity={0}
        flare={false}
      >
        {children}
      </SpotlightCard>
    </Magnet>
  );
}
