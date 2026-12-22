import { experienceCards, type ExperienceCardItem } from "@/lib/data";
import { Reveal, SectionHeading } from "@/components/ui";

function ExperienceCard({ item, delay }: { item: ExperienceCardItem; delay: number }) {
  return (
    <Reveal
      delay={delay}
      className="flex w-full flex-col justify-between rounded-3xl sm:rounded-[2rem] bg-white p-7 sm:p-9 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.06),0_2px_8px_-1px_rgba(0,0,0,0.03)] border border-forest-900/[0.04] transition-transform duration-300 hover:-translate-y-1"
    >
      <div>
        {item.logo ? (
          <div className="mb-7 flex min-h-[64px] items-center">{item.logo}</div>
        ) : (
          <div className="mb-7 flex min-h-[64px] items-center">
            <span className="font-display text-sm font-semibold tracking-wide text-forest-800 uppercase">
              Field Engagement
            </span>
          </div>
        )}

        <h3 className="font-display text-[1.25rem] sm:text-[1.38rem] font-semibold leading-snug text-forest-900">
          {item.title}
        </h3>

        <p className="mt-2 text-sm font-medium text-[#b05d3b]">{item.subtitle}</p>

        <div className="mt-5 space-y-2 text-sm leading-relaxed text-charcoal/75">
          {item.bullets.map((b, i) => (
            <p key={i}>{b}</p>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export function Experience() {
  return (
    <section id="experience" className="bg-bone py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Experience" title="Professional experience" />
        <ol className="mt-8 flex flex-col gap-6 lg:mt-12">
          {experienceCards.map((item, i) => (
            <li
              key={`${item.title}-${item.subtitle}-${i}`}
              className="sticky"
              style={{ top: `${92 + i * 14}px`, zIndex: i + 1 }}
            >
              <ExperienceCard item={item} delay={0} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
