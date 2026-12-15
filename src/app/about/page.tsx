import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
};

const skills = [
  "End-to-end product design",
  "User research & usability testing",
  "Interaction & visual design",
  "Design systems",
  "Accessibility (WCAG)",
  "Prototyping & design ops",
];

export default function About() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
        Hello, I&apos;m Landon.
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-muted">
        I&apos;m a Lead UX Designer in Little Rock, AR, with a passion for
        designing web products that feel approachable, clear, and useful. I
        believe the best design work starts with listening — to users, to
        teammates, and to the problem itself.
      </p>
      <p className="mt-4 leading-relaxed text-muted">
        Placeholder bio. The full story — how I got here, what I care about,
        and what I&apos;m looking for next — is coming soon.
      </p>

      <section className="mt-14">
        <h2 className="text-2xl font-bold tracking-tight">What I do</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-lg border border-line bg-surface px-4 py-3 text-sm"
            >
              {skill}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14 rounded-xl border border-line bg-surface p-6">
        <p className="text-muted">
          Want the short version?{" "}
          <Link href="/resume" className="font-medium text-accent hover:text-accent-dark">
            See my resume →
          </Link>
        </p>
      </section>
    </div>
  );
}