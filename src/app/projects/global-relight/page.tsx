import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isUnlocked } from "@/lib/auth";
import { projectUnlockHref } from "@/content/projects";
import { ProjectHero } from "@/components/project-hero";
import { ProjectNav } from "@/components/project-nav";
import { ContactCta } from "@/components/contact-cta";

export const metadata: Metadata = {
  title: "GlobalRelight",
  robots: { index: false, follow: true }, // Pending content migration.
};

export const instant = false;

export default async function GlobalRelightPage() {
  if (!(await isUnlocked())) {
    redirect(projectUnlockHref("global-relight"));
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16">
      <ProjectHero
        title="GlobalRelight"
        tagline="A storytelling platform that turns clean-energy program data into stories communities act on."
        year="2023"
        role="UX Designer"
        tags={["Web Design", "Storytelling", "Sustainability"]}
        image="/work/global-relight.svg"
        imageAlt="Cover artwork for GlobalRelight"
      />

      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
        <p className="mt-3 leading-relaxed text-muted">
          GlobalRelight pairs clean-energy program data with the stories of the
          communities it serves, so funders and partners can see where funding
          actually lands. Impact reporting previously stalled in PDF annexes;
          partners renewed on anecdotes instead of evidence.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight">How it reads</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted">
          <li>
            One metric per story, placed where the emotion peaks — the number
            lands as a punchline, not a footnote.
          </li>
          <li>
            Each program page answers three questions a funder actually asks:
            what changed, for whom, and what&apos;s next.
          </li>
          <li>
            Readability was tested with non-expert reviewers; if a sentence
            needed a glossary, it was rewritten.
          </li>
        </ul>
      </section>

      <aside className="mt-10 rounded-xl border border-line bg-surface p-6">
        <p className="flex flex-wrap items-center gap-2 text-3xl font-bold text-accent">
          2 days <span className="sr-only">to</span> <ArrowRightIcon aria-hidden size={24} /> 1 week
        </p>
        <p className="mt-1 text-sm text-muted">
          program renewal prep, once partners could start from the data
        </p>
      </aside>

      <ProjectNav
        prev={{ slug: "opas-portal", title: "OPAS Portal" }}
        next={{ slug: "confloe", title: "Confloe" }}
      />

      <div className="mt-12">
        <ContactCta
          heading="Like this?"
          body="If turning dense data into stories matters to your team, I'd love to talk."
          subject="About GlobalRelight"
        />
      </div>
    </div>
  );
}
