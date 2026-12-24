import { Roboto_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { BackToTop } from "@/components/back-to-top";
import styles from "./case-study.module.css";

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  weight: "400",
});

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${styles.typography} ${robotoMono.variable}`}>
      {children}
      <BackToTop />
    </div>
  );
}
