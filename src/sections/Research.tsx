import { profiles, researchTopics } from "@/lib/data";
import { Reveal, SectionHeading } from "@/components/ui";

export function Research() {
  return (
    <section
      id="research"
      className="panel relative isolate overflow-hidden bg-forest-950 py-16 text-bone sm:py-20 lg:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="research-orb research-orb-a" />
        <div className="research-orb research-orb-b" />
        <div className="research-orb research-orb-c" />
      </div>
      <div aria-hidden="true" className="research-contours pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="research-grain pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Research" title="Publications" tone="dark" />

        <Reveal>
          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mt-8">
            <p className="copy-lg max-w-md text-bone/75">
              Published papers are listed on Google Scholar and ResearchGate.
            </p>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a
                href={profiles.scholar}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-bone px-5 py-2.5 text-sm font-medium text-forest-900 transition-colors hover:bg-gold-soft"
              >
                Google Scholar
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                  ↗
                </span>
              </a>
              <a
                href={profiles.researchgate}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-bone/30 bg-bone/5 px-5 py-2.5 text-sm font-medium text-bone backdrop-blur-sm transition-colors hover:border-gold-soft hover:text-gold-soft"
              >
                ResearchGate
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <ul className="mt-8 flex flex-wrap gap-2 lg:mt-10">
            {researchTopics.map((t) => (
              <li
                key={t}
                className="rounded-full border border-bone/15 bg-bone/[0.06] px-3.5 py-1.5 text-[13px] font-medium text-bone/75"
              >
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
