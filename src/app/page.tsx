import Link from "next/link";
import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/project-card";
import { ContactCta } from "@/components/contact-cta";

const civic = projects.filter((p) => p.category === "Civic & public service");
const other = projects.filter((p) => p.category === "Other work");

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6">
      {/* Hero */}
      <section className="flex flex-col gap-6 pb-12 pt-16 md:pb-16 md:pt-24">
        <h1 className="max-w-2xl text-5xl font-bold tracking-tight md:text-6xl">
          Rethinking Government Software.
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted">
          I&apos;m Landon Messmer — a UX designer in Little Rock, AR, crafting
          clear, human experiences for complex systems, from research and
          wireframes to polished, accessible interfaces.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="#work"
            className="rounded-lg bg-accent px-5 py-2.5 font-medium text-white transition hover:bg-accent-dark"
          >
            View selected work
          </Link>
          <a
            href="mailto:hello@landonux.design"
            className="rounded-lg border border-line bg-surface px-5 py-2.5 font-medium transition hover:border-accent"
          >
            Get in touch
          </a>
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className="flex flex-col gap-10 pb-16">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-bold tracking-tight">Selected Work</h2>
          <p className="text-muted">
            Some projects are password-protected while under review or NDA.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-semibold">Civic &amp; public service</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {civic.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-semibold">Other work</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {other.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* About teaser */}
      <section className="mb-12 rounded-xl border border-line bg-surface p-8 md:p-10">
        <h2 className="text-2xl font-bold tracking-tight">
          Design that people can actually use
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">
          I pair hands-on research with pragmatic craft: I prototype early, test
          with real people, and ship interfaces that hold up in the wild.
        </p>
        <Link
          href="/about"
          className="mt-5 inline-block font-medium text-accent transition hover:text-accent-dark"
        >
          More about me
        </Link>
      </section>

      {/* Closing CTA */}
      <section className="pb-20">
        <ContactCta
          heading="Let's work together"
          body="I'm open to senior UX roles and civic-tech collaborations. Tell me what you're building."
          subject="Portfolio inquiry"
        />
      </section>
    </div>
  );
}