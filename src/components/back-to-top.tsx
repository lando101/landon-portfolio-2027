"use client";

import { CaretUpIcon } from "@phosphor-icons/react";
import { useSyncExternalStore } from "react";
import styles from "./back-to-top.module.css";

function subscribe(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getSnapshot() {
  return window.scrollY > 500;
}

function getServerSnapshot() {
  return false;
}

export function BackToTop() {
  const visible = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function scrollToTop() {
    const heading = document.querySelector<HTMLElement>("#main h1");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <button
      type="button"
      className={styles.button}
      data-visible={visible}
      aria-label="Back to top"
      title="Back to top"
      onClick={scrollToTop}
    >
      <CaretUpIcon aria-hidden size={24} weight="bold" />
    </button>
  );
}
