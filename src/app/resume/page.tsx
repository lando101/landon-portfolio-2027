import type { Metadata } from "next";
import { PrintButton } from "@/components/print-button";

export const metadata: Metadata = {
  title: "Resume",
  robots: { index: false, follow: true }, // Pending content migration.
};

const experience = [
  {
    role: "Lead UX Designer",
    org: "Clever Digital",
    period: "2023–Present",
    note: "Lead design for public services, from early research through launch.",
  },
  {
    role: "UX Designer",
    org: "Studio Nimbus",
    period: "2020–2023",
    note: "Designed web applications and reusable components for nonprofits and civic organizations.",
  },
  {
    role: "Product Designer",
    org: "Freelance",
    period: "2018–2020",
    note: "Conducted user research and designed interfaces for early-stage startups.",
  },
];

const education = [
  {
    school: "University of Central Arkansas",
    detail: "BA in Computer Information Systems, minor in Design",
  },
];

export default function Resume() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Resume</h1>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <p className="text-muted">
          You can print my resume or save it as a PDF.
        </p>
        <PrintButton />
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight">Experience</h2>
        <ol className="mt-6 flex flex-col gap-6">
          {experience.map((job) => (
            <li
              key={job.role}
              className="rounded-xl border border-line bg-surface p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-bold">
                  {job.role} · {job.org}
                </h3>
                <span className="text-sm text-muted">{job.period}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {job.note}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight">Education</h2>
        {education.map((item) => (
          <div
            key={item.school}
            className="mt-6 rounded-xl border border-line bg-surface p-6"
          >
            <h3 className="font-bold">{item.school}</h3>
            <p className="mt-1 text-sm text-muted">{item.detail}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
