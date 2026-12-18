import type { Metadata } from "next";
import { ProjectHero } from "@/components/project-hero";
import { ProjectNav } from "@/components/project-nav";
import { ContactCta } from "@/components/contact-cta";

export const metadata: Metadata = {
  title: "Confloe",
  robots: { index: false, follow: true }, // Pending content migration.
};

export default function ConfloePage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16">
      <ProjectHero
        title="Confloe"
        tagline="A plant-care companion that keeps houseplants alive with gentle, timely nudges."
        year="2022"
        role="Product Designer"
        tags={["Mobile", "Consumer", "Onboarding"]}
        image="/work/confloe.svg"
        imageAlt="Cover artwork for Confloe"
      />

      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
        <p className="mt-3 leading-relaxed text-muted">
          Confloe learns each plant&apos;s quirks and sends reminders that feel
          helpful, not nagging. Plant apps drown owners in generic advice;
          people wanted answers for their pothos, right now.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight">Reminder tone, tested</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-line bg-surface p-5">
            <h3 className="font-bold text-accent">We send</h3>
            <ul className="mt-2 space-y-1 text-sm leading-relaxed text-muted">
              <li>“Your basil is thirsty today.”</li>
              <li>“Cold snap coming — move the fern.”</li>
              <li>One nudge per plant, max.</li>
            </ul>
          </div>
          <div className="rounded-xl border border-line bg-surface p-5">
            <h3 className="font-bold">Never</h3>
            <ul className="mt-2 space-y-1 text-sm leading-relaxed text-muted">
              <li>Streaks, badges, or guilt.</li>
              <li>Generic care essays.</li>
              <li>More than one reminder a day.</li>
            </ul>
          </div>
        </div>
      </section>

      <aside className="mt-10 rounded-xl border border-line bg-surface p-6">
        <p className="text-3xl font-bold text-accent">Week 4</p>
        <p className="mt-1 text-sm text-muted">
          beta plants showed noticeably better survival, and owners called the
          nudges “a friend who texts”
        </p>
      </aside>

      <ProjectNav prev={{ slug: "global-relight", title: "GlobalRelight" }} />

      <div className="mt-12">
        <ContactCta
          heading="Like this?"
          body="If consumer products with a gentle touch are your thing, I'd love to talk."
          subject="About Confloe"
        />
      </div>
    </div>
  );
}
