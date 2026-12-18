import type { Metadata } from "next";
import Link from "next/link";
import {
  Funnel_Display,
  Funnel_Sans,
  Geist,
  Geist_Mono,
  Inter,
  JetBrains_Mono,
} from "next/font/google";
import { Nav } from "@/components/nav";
import GradualBlur from "@/components/react-bits/GradualBlur";
import { siteDescription, siteTitle, siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const funnelDisplay = Funnel_Display({
  variable: "--font-funnel-display",
  subsets: ["latin"],
  weight: ["800"],
});

const funnelSans = Funnel_Sans({
  variable: "--font-funnel-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s — Landon Messmer",
  },
  description: siteDescription,
};

// Run in the document head so a reload cannot briefly paint a restored scroll position.
const homepageReloadScroll = `
  (() => {
    if (location.pathname !== "/" || location.hash || history.scrollRestoration !== "auto") return;
    if (performance.getEntriesByType("navigation")[0]?.type !== "reload") return;

    history.scrollRestoration = "manual";
    const restore = () => {
      history.scrollRestoration = "auto";
      removeEventListener("pagehide", restore);
    };
    addEventListener("pagehide", restore, { once: true });
    addEventListener("pageshow", () => {
      requestAnimationFrame(() => requestAnimationFrame(restore));
    }, { once: true });
  })();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${funnelDisplay.variable} ${funnelSans.variable} ${jetbrainsMono.variable} ${inter.variable} h-full scroll-pt-[var(--site-header-height)] antialiased`}
    >
      <head>
        <style>{`
          @media (prefers-reduced-motion: no-preference) and (scripting: enabled) {
            [data-animated-content-mount-pending] {
              opacity: 0;
              visibility: hidden;
            }
          }
        `}</style>
        <script id="homepage-reload-scroll" dangerouslySetInnerHTML={{ __html: homepageReloadScroll }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <header className="sticky top-0 z-20 bg-transparent">
          <GradualBlur
            position="top"
            height="var(--site-header-height)"
            strength={1.25}
            layers={6}
            curve="bezier"
            zIndex={0}
          />
          <div className="relative z-10 flex h-[var(--site-header-height)] w-full items-center justify-between px-6 md:px-8">
            <Link href="/" className="font-brand text-xl leading-none">
              <span className="font-medium text-black">LANDON</span>{" "}
              <span className="font-light text-[rgba(92,92,92,0.83)]">UX</span>
            </Link>
            <Nav />
          </div>
        </header>
        <main id="main" className="flex-1">
          {children}
        </main>
        <footer className="border-t border-line">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>© 2027 Landon Messmer. All rights reserved.</p>
            <a
              href="mailto:hello@landonux.design"
              className="transition hover:text-ink"
            >
              hello@landonux.design
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
