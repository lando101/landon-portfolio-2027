import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  robots: { index: false, follow: true }, // Pending content migration.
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
        I’m a lead UX designer and front-end engineer. I work with government
        teams to make everyday tasks easier, from checking a student loan
        balance to finding the right application.
      </p>
      <p className="mt-4 leading-relaxed text-muted">
        I start by listening to the people who use a service and the team
        behind it. I share early sketches, build prototypes, and watch where
        people get stuck. Sometimes a clearer label or a more visible button
        makes all the difference.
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
          <Link
            href="/resume"
            className="font-medium text-accent transition hover:text-accent-dark"
          >
            See my resume
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
