import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { isUnlocked } from "@/lib/auth";
import { projectUnlockHref } from "@/content/projects";
import { ProjectHero } from "@/components/project-hero";
import { ProjectNav } from "@/components/project-nav";
import { ContactCta } from "@/components/contact-cta";

// Renders at request time: this project reads the unlock cookie.
export const instant = false;

export const metadata: Metadata = {
  title: "OPAS Portal",
  robots: { index: false, follow: true },
};

const steps = [
  [
    "Something is wrong",
    "One sentence in plain language: “Grandpa is confused and missed his meds.” No jargon, no categories to guess at.",
  ],
  [
    "We see what's available",
    "Local services matched by need and distance, with wait times shown honestly.",
  ],
  [
    "Someone follows up",
    "Referrals don't end at a confirmation screen; the portal keeps the loop closed with the family.",
  ],
] as const;

export default async function OpasPortalPage() {
  if (!(await isUnlocked())) {
    redirect(projectUnlockHref("opas-portal"));
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16">
      <ProjectHero
        title="OPAS Portal"
        tagline="A portal that connects older adults and their families to local care services in three clicks."
        year="2023"
        role="Senior UX Designer"
        tags={["Service Design", "Government", "Accessibility"]}
        image="/work/opas-portal.svg"
        imageAlt="Cover artwork for OPAS Portal"
      />

      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
        <p className="mt-3 leading-relaxed text-muted">
          OPAS helps older adults and their families find local care services —
          large type, plain language, and a path from “something is wrong” to
          “here is help” in three clicks. Families in crisis previously hit a
          phone tree and a PDF directory.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight">The three clicks</h2>
        <ol className="mt-6 space-y-4">
          {steps.map(([title, body], i) => (
            <li key={title} className="flex gap-4 rounded-xl border border-line bg-surface p-5">
              <span className="font-mono text-sm text-accent">{`0${i + 1}`}</span>
              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10 rounded-xl border border-line bg-surface p-6">
        <p className="leading-relaxed text-muted">
          &ldquo;I stopped guessing which agency to call. My sister fills it
          out from her phone and it just works.&rdquo;
        </p>
        <p className="mt-2 font-mono text-xs text-muted">
          — participant, usability session with a family caregiver
        </p>
      </section>

      <ProjectNav
        prev={{ slug: "sa-gov", title: "StudentAid.gov" }}
        next={{ slug: "global-relight", title: "GlobalRelight" }}
      />

      <div className="mt-12">
        <ContactCta
          heading="Like this?"
          body="If service design for public programs is your world, I'd love to talk."
          subject="About OPAS Portal"
        />
      </div>
    </div>
  );
}
