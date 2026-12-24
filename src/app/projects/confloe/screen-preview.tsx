"use client";

import { MoonIcon, PlayCircleIcon, SunIcon, VideoCameraIcon } from "@phosphor-icons/react";
import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { ScreenLens } from "../case-study-media";
import styles from "./coinfloe.module.css";

const videoBase = "https://ux-portfolio-lcm.s3.amazonaws.com/coinfloe/videos/";
const views = [
  { label: "Video", Icon: VideoCameraIcon },
  { label: "Light", Icon: SunIcon },
  { label: "Dark", Icon: MoonIcon },
] as const;

function Recording({ file, title, poster, sizes }: {
  file: string;
  title: string;
  poster: StaticImageData;
  sizes: string;
}) {
  const [status, setStatus] = useState<"ready" | "started" | "failed">("ready");
  if (status === "ready") {
    return (
      <button type="button" className={styles.poster} onClick={() => setStatus("started")} aria-label={`Play demo: ${title}`}>
        <Image src={poster} alt="" fill sizes={sizes} />
        <span><PlayCircleIcon size={28} aria-hidden /> Play demo</span>
      </button>
    );
  }

  const src = videoBase + file;
  return (
    <div className={styles.recording}>
      {status === "failed" ? (
        <p>Video unavailable. <a href={src} target="_blank" rel="noopener noreferrer">Open the original recording</a></p>
      ) : (
        <video src={src} controls playsInline autoPlay muted aria-label={title} onError={() => setStatus("failed")} />
      )}
    </div>
  );
}

export function ScreenPreview({ title, id, light, dark, alt }: {
  title: string;
  id: string;
  light: StaticImageData;
  dark: StaticImageData;
  alt: string;
}) {
  const [view, setView] = useState<(typeof views)[number]["label"]>(views[0].label);
  return (
    <>
      <div className={styles.switcher} role="group" aria-label={title + " preview"}>
        {views.map(({ label, Icon }) => (
          <button type="button" key={label} aria-pressed={view === label} onClick={() => setView(label)}>
            <Icon size={18} aria-hidden />{label}
          </button>
        ))}
      </div>
      {view === "Video" ? (
        <Recording file={id + "-video.mp4"} title={title + " walkthrough"} poster={dark} sizes="(min-width: 870px) 800px, 92vw" />
      ) : (
        <ScreenLens image={view === "Dark" ? dark : light} width={800} alt={alt + " (" + view.toLowerCase() + " theme)"} />
      )}
    </>
  );
}

export function FullDemo({ poster }: { poster: StaticImageData }) {
  return (
    <Recording file="demo.mp4" title="Coinfloe full product demo" poster={poster} sizes="(min-width: 1180px) 1080px, 92vw" />
  );
}
