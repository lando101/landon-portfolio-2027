import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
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
  title: "StudentAid.gov",
  robots: { index: false, follow: true },
};

export default async function SaGovPage() {
  if (!(await isUnlocked())) {
    redirect(projectUnlockHref("sa-gov"));
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16">
      <ProjectHero
        title="StudentAid.gov"
        tagline="A service-gateway dashboard that makes agency performance visible to the people who run it."
        year="2024"
        role="UX Designer"
        tags={["Dashboards", "Data Viz", "Government"]}
        image="/work/sa-gov.svg"
        imageAlt="Cover artwork for StudentAid.gov"
      />

      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
        <p className="mt-3 leading-relaxed text-muted">
          The dashboard is the single view agency leaders use to see service
          levels across state programs — request volume, wait times, and
          staffing load — without reconciling five spreadsheets.
        </p>
      </section>

      <section className="mt-10 grid gap-4 sm:grid-cols-3">
        {[
          { stat: "2 days", result: "½ day", label: "weekly reporting after launch" },
          { stat: "5", result: "1", label: "data exports replaced by one source" },
          { stat: "1 slide", label: "the dashboard that opens the leadership review" },
        ].map(({ stat, result, label }) => (
          <div key={label} className="rounded-xl border border-line bg-surface p-5">
            <p className="flex flex-wrap items-center gap-1.5 text-xl font-bold text-accent">
              {stat}
              {result && (
                <>
                  <span className="sr-only"> to </span>
                  <ArrowRightIcon aria-hidden size={18} />
                  {result}
                </>
              )}
            </p>
            <p className="mt-1 text-sm text-muted">{label}</p>
          </div>
        ))}
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight">Decisions that mattered</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted">
          <li>
            Metrics are grouped per role, not per department — card sorting with
            analysts decided what shows up first on each view.
          </li>
          <li>
            Alerts tolerate noise: a threshold breach has to persist two cycles
            before it surfaces, so leaders stop crying wolf.
          </li>
          <li>
            Every number links back to its export row. Trust came from
            traceability, not prettier charts.
          </li>
        </ul>
      </section>

      <ProjectNav
        prev={{ slug: "aidan", title: "Aidan" }}
        next={{ slug: "opas-portal", title: "OPAS Portal" }}
      />

      <div className="mt-12">
        <ContactCta
          heading="Like this?"
          body="If this dashboard resembles what you're building, I'd love to talk."
          subject="About StudentAid.gov"
        />
      </div>
    </div>
  );
}
