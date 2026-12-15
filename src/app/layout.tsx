import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Landon Messmer — UX Designer",
    template: "%s — Landon Messmer",
  },
  description:
    "UX portfolio of Landon Messmer — case studies and interactive projects showcasing user experience design work.",
};

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <header className="border-b border-line bg-surface">
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
            <Link
              href="/"
              className="text-sm font-bold tracking-widest uppercase"
            >
              Landon UX
            </Link>
            <nav className="flex gap-6 text-sm">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} className="text-muted transition hover:text-ink">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-line bg-surface">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>© 2027 Landon Messmer. All rights reserved.</p>
            <a href="mailto:hello@landonux.design" className="transition hover:text-ink">
              hello@landonux.design
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}