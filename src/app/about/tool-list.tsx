"use client";

import { CaretDownIcon } from "@phosphor-icons/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./about.module.css";

const tools = [
  "Figma", "OpenAI", "Claude", "TypeScript", "Next.js", "Angular",
  "GitHub", "Azure", "Google Analytics", "Sketch", "Adobe Creative Suite",
];

export function ToolList() {
  const id = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const [firstRowCount, setFirstRowCount] = useState(tools.length);
  const [expanded, setExpanded] = useState(false);
  const wraps = firstRowCount < tools.length;
  const collapsed = wraps && !expanded;

  useEffect(() => {
    // The tools row shifts the scroll positions of every entry below it.
    ScrollTrigger.refresh(true);
  }, [collapsed]);

  useEffect(() => {
    const list = listRef.current;
    if (!list || typeof ResizeObserver === "undefined") return;

    const items = Array.from(list.querySelectorAll("li"));
    const observer = new ResizeObserver(() => {
      const nextRow = items.findIndex(item => item.offsetTop !== items[0].offsetTop);
      setFirstRowCount(nextRow === -1 ? items.length : nextRow);
      if (nextRow === -1) setExpanded(false);
    });

    observer.observe(list);
    // Font changes can move a tool to another line without resizing the clipped list.
    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {wraps && (
        <button
          type="button"
          className={styles.toolToggle}
          aria-controls={id}
          aria-expanded={expanded}
          onClick={() => setExpanded(value => !value)}
        >
          {expanded ? "View less" : "View more"}
          <span className="sr-only"> tools</span>
          <CaretDownIcon aria-hidden size={14} weight="bold" />
        </button>
      )}
      <ul ref={listRef} id={id} role="list" data-collapsed={collapsed}>
        {tools.map((tool, index) => (
          <li key={tool} aria-hidden={collapsed && index >= firstRowCount}>{tool}</li>
        ))}
      </ul>
    </>
  );
}
