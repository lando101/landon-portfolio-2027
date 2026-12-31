import GradientASCII from "@/components/react-bits/GradientASCII";
import styles from "./hero.module.css";

export function HeroBackdrop({ glyphOpacity = 0.74 }: { glyphOpacity?: number }) {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <GradientASCII
        className={styles.ascii}
        colors={["#769b8c", "#9bc9af", "#b7ddcf", "#d4ebef"]}
        cellSize={18}
        density={0.76}
        glyphOpacity={glyphOpacity}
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
  );
}
