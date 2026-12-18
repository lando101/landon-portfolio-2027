import { contactEmail } from "@/lib/site";

export function ContactCta({
  heading,
  body,
  subject,
}: {
  heading: string;
  body: string;
  subject: string;
}) {
  return (
    <section className="rounded-xl border border-line bg-surface p-8 md:p-10">
      <h2 className="text-2xl font-bold tracking-tight">{heading}</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">{body}</p>
      <a
        href={`mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`}
        className="mt-6 inline-block rounded-lg bg-accent px-5 py-2.5 font-medium text-white transition hover:bg-accent-dark"
      >
        Start a conversation
      </a>
    </section>
  );
}
