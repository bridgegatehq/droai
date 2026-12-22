import { expertise, expertiseIntro } from "@/lib/data";
import { Icon } from "@/components/Icon";
import { Reveal, SectionHeading } from "@/components/ui";

const petal = "M0 -24C17 -46 17 -74 0 -96C-17 -74 -17 -46 0 -24Z";

function Flower({ count }: { count: number }) {
  const step = 360 / count;
  return (
    <svg aria-hidden="true" viewBox="-100 -100 200 200" className="h-32 w-32 shrink-0 sm:h-40 sm:w-40">
      {Array.from({ length: count }).map((_, i) => (
        <path
          key={i}
          d={petal}
          transform={`rotate(${(i * step).toFixed(3)})`}
          fill={i % 2 === 0 ? "var(--color-gold-soft)" : "var(--color-sage-300)"}
        />
      ))}
    </svg>
  );
}

export function Expertise() {
  return (
    <section id="expertise" className="panel bg-bone-dark py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Expertise" title="Areas of specialisation" />

        <div className="mt-8 grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:mt-12 lg:grid-cols-4">
          <div className="col-span-2 flex items-center justify-between gap-4 overflow-hidden rounded-[2rem] bg-forest-800 p-6 text-bone sm:p-7">
            <Reveal>
              <p className="font-display numeral text-[4.5rem] font-medium leading-[0.85] tracking-[-0.04em] sm:text-[5.5rem]">
                {expertiseIntro.count}
              </p>
              <p className="mt-4 text-base text-bone/85">{expertiseIntro.label}</p>
            </Reveal>
            <Flower count={expertiseIntro.count} />
          </div>

          {expertise.map((item, i) => (
            <Reveal key={item.title} delay={(i % 4) * 60}>
              <div className="group flex h-full flex-col rounded-[1.75rem] bg-bone p-4 sm:rounded-[2rem] sm:p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sage-200 text-forest-800 transition-colors duration-300 group-hover:bg-forest-800 group-hover:text-gold-soft">
                  <Icon name={item.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-base font-medium leading-tight text-forest-900 sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px] leading-snug text-charcoal/70">{item.blurb}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
