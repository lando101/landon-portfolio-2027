import { CodepenLogoIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./case-study.module.css";
import vscode from "./images/vscode.png";
import figma from "./images/figma-mark.png";
import photoshop from "./images/photoshop.png";
import illustrator from "./images/illustrator.png";

export function DesignTools({ children }: { children?: ReactNode }) {
  return (
    <ul className={styles.tools}>
      <li><Image src={vscode} alt="Visual Studio Code" /></li>
      <li><Image src={figma} alt="Figma" /></li>
      <li><Image src={photoshop} alt="Photoshop" /></li>
      <li><Image src={illustrator} alt="Illustrator" /></li>
      <li><CodepenLogoIcon size={25} color="#18181b" aria-label="CodePen" role="img" /></li>
      {children}
    </ul>
  );
}
