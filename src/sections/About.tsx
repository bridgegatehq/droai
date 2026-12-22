import { about, affiliationLogos, licenses, sectors } from "@/lib/data";
import { Reveal, SectionHeading } from "@/components/ui";

/** Decorative golden spiral, matching the original section ornament. */
function Spiral() {
  const turns = 14;
  const pts: string[] = [];
  for (let i = 0; i <= turns * 12; i++) {
    const t = i / 12;
    const angle = t * Math.PI * 2;
    const r = 4 + t * 12.2;
    const x = 200 + r * Math.cos(angle);
    const y = 200 + r * Math.sin(angle);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const segments = [];
  for (let s = 0; s < turns; s++) {
    const start = s * 12;
    const slice = pts.slice(start, start + 13).join(" ");
    segments.push(
      <polyline
        key={s}
        points={slice}
        fill="none"
        stroke="var(--color-gold-soft)"
        strokeWidth={s % 4 === 3 ? 3 : 1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.9 - s * 0.045}
      />,
    );
  }
  return (
    <svg viewBox="0 0 400 400" fill="none" className="absolute -right-24 -top-28 -z-10 w-[20rem] sm:-right-16 sm:-top-20 sm:w-[28rem]" aria-hidden="true">
      <g className="spiral-spin">{segments}</g>
    </svg>
  );
}

export function About() {
  return (
    <section id="about" className="bg-bone py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-5">
            <div className="max-w-3xl">
              <SectionHeading eyebrow="About" title="Background" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <Reveal>
              <p className="copy-lg max-w-xl text-charcoal/80">{about.lede}</p>
            </Reveal>
            <Reveal delay={80}>
              <p className="copy mt-4 max-w-xl text-charcoal/65">{about.principle}</p>
            </Reveal>
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:gap-4 lg:mt-12 lg:grid-cols-12 lg:items-stretch">
          <div className="relative isolate flex min-h-72 flex-col justify-end overflow-hidden rounded-[2rem] bg-forest-800 p-7 text-bone sm:min-h-80 sm:p-9 lg:col-span-5 lg:row-span-2">
            <Spiral />
            <Reveal>
              <p className="font-display numeral text-[4.5rem] font-medium leading-[0.85] tracking-[-0.04em] sm:text-[5.5rem]">
                {about.years}
                <span>{about.yearsSuffix}</span>
              </p>
              <p className="mt-4 text-base text-bone/85 sm:text-lg">{about.yearsLabel}</p>
            </Reveal>
          </div>

          <div className="flex flex-col rounded-[2rem] bg-bone-dark p-6 sm:p-8 lg:col-span-4">
            <Reveal>
              <h3 className="font-display text-base font-medium leading-tight text-forest-900 sm:text-lg">
                Licenses &amp; certifications
              </h3>
            </Reveal>
            <Reveal delay={70} className="flex flex-1 flex-col">
              <ul className="mt-5 flex flex-1 flex-col justify-between gap-4">
                {licenses.map((item) => (
                  <li key={item.title} className="flex items-center gap-3">
                    <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-white p-1 shadow-sm ring-1 ring-forest-900/6">
                      {item.logo}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium leading-snug text-forest-900">{item.title}</p>
                      <p className="mt-0.5 text-[12px] leading-snug text-charcoal/65">{item.org}</p>
                      <p className="mt-0.5 text-[11px] text-charcoal/50">{item.meta}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* Sectors of practice */}
        <Reveal className="mt-3 sm:mt-4">
          <div className="rounded-[2rem] bg-bone-dark p-7 sm:p-9">
            <h3 className="font-display text-base font-medium leading-tight text-forest-900 sm:text-lg">
              Sectors of practice
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {sectors.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-forest-900/10 bg-bone px-3.5 py-1.5 text-[13px] font-medium text-forest-800"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Affiliations — current affiliation, employers and academic institutions */}
        <Reveal className="mt-3 sm:mt-4">
          <div className="rounded-[2rem] border border-forest-900/8 bg-bone-dark p-7 sm:p-9">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-display text-base font-medium leading-tight text-forest-900 sm:text-lg">
                Affiliations and institutional experience
              </h3>
              <p className="copy-sm text-charcoal/55">
                Current affiliation, employers and academic institutions
              </p>
            </div>
            {/* Mobile: continuous loop */}
            <div className="affiliations-marquee mt-6 overflow-hidden sm:hidden" aria-label="Affiliations">
              <div className="affiliations-track flex w-max">
                {[0, 1].map((dup) => (
                  <div className="flex shrink-0 items-center gap-2.5 pr-2.5" key={dup} aria-hidden={dup === 1}>
                    {affiliationLogos.map((item) => (
                      <span
                        key={item.label}
                        className="logo-tile grid h-24 w-36 shrink-0 place-items-center rounded-[1.5rem] border border-forest-900/6 bg-white p-4 shadow-sm"
                      >
                        {item.node}
                        <span className="sr-only">{item.label}</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            {/* Desktop: grid */}
            <ul className="mt-6 hidden grid-cols-2 gap-2.5 sm:grid sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
              {affiliationLogos.map((item) => (
                <li
                  key={item.label}
                  className="logo-tile rounded-[1.5rem] border border-forest-900/6 bg-white p-4 sm:rounded-[1.75rem] sm:p-5 shadow-sm"
                >
                  <span className="grid w-full place-items-center min-h-[4.5rem] sm:min-h-[5.5rem]">{item.node}</span>
                  <span className="sr-only">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
