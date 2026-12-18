import type { Metadata } from "next";
import { ProjectHero } from "@/components/project-hero";
import { ProjectNav } from "@/components/project-nav";
import { ContactCta } from "@/components/contact-cta";

export const metadata: Metadata = {
  title: "Aidan",
  robots: { index: false, follow: true }, // Pending content migration.
};

export default function AidanPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16">
      <ProjectHero
        title="Aidan"
        tagline="An AI assistant that helps citizens navigate government benefits without the paperwork maze."
        year="2025"
        role="Lead UX Designer"
        tags={["AI", "User Research", "Accessibility"]}
        image="/work/aidan.svg"
        imageAlt="Cover artwork for Aidan"
      />

      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
        <p className="mt-3 leading-relaxed text-muted">
          Aidan is a conversational assistant that walks residents through
          benefit eligibility, required documents, and application status in
          plain language. Instead of a forty-page PDF and a phone tree, people
          get an answer that accounts for their actual household.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight">Problem</h2>
        <p className="mt-3 leading-relaxed text-muted">
          Residents abandoned applications mid-process because the rules lived
          in dense PDFs and the help line answered only during office hours.
          Caseworkers spent a third of their week repeating the same
          eligibility explanations by phone.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight">What I changed</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted">
          <li>
            Replaced the document checklist with a conversational intake that
            asks one question at a time.
          </li>
          <li>
            Made every answer traceable to a source document a caseworker
            approved — no invented policy.
          </li>
          <li>
            Added a &ldquo;what happens next&rdquo; status view so people stop
            calling to ask where their application stands.
          </li>
        </ul>
      </section>

      <aside className="mt-10 rounded-xl border border-line bg-surface p-6">
        <p className="text-3xl font-bold text-accent">+22%</p>
        <p className="mt-1 text-sm text-muted">
          completed applications in the pilot county, and eligibility phone
          calls cut in half
        </p>
      </aside>

      <ProjectNav next={{ slug: "sa-gov", title: "StudentAid.gov" }} />

      <div className="mt-12">
        <ContactCta
          heading="Like this?"
          body="If Aidan resembles what you're building, I'd love to talk."
          subject="About Aidan"
        />
      </div>
    </div>
  );
}
