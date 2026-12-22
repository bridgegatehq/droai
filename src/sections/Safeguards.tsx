import { useState } from "react";
import { instruments } from "@/lib/data";
import { Icon } from "@/components/Icon";
import { Reveal, SectionHeading } from "@/components/ui";

export function Safeguards() {
  const [active, setActive] = useState(0);
  const current = instruments[active];

  return (
    <section id="safeguards" className="panel bg-forest-950 py-16 text-bone sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Safeguards" title="Safeguards instruments and services" tone="dark" />

        <div className="mt-8 lg:mt-12">
          <div className="grid gap-3 sm:gap-4 lg:grid-cols-12">
            <div
              role="tablist"
              aria-label="Safeguards instruments"
              className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:col-span-7"
            >
              {instruments.map((inst, i) => {
                const selected = i === active;
                return (
                  <button
                    key={inst.code}
                    type="button"
                    role="tab"
                    id={`instrument-tab-${inst.code}`}
                    aria-selected={selected}
                    aria-controls={`instrument-panel-${inst.code}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(i)}
                    className={`flex cursor-pointer flex-col items-center justify-center gap-2.5 rounded-3xl px-2 py-5 transition-colors duration-300 sm:rounded-[2rem] sm:py-8 ${
                      selected ? "bg-gold-soft text-forest-900" : "bg-bone/[0.07] text-bone hover:bg-bone/15"
                    }`}
                  >
                    <Icon name={inst.icon} className="h-6 w-6 sm:h-7 sm:w-7" />
                    <span className="font-display text-xl font-medium leading-none sm:text-[1.75rem]">{inst.code}</span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5">
              <div
                role="tabpanel"
                id={`instrument-panel-${current.code}`}
                aria-labelledby={`instrument-tab-${current.code}`}
                className="h-full rounded-[2rem] border border-bone/12 bg-bone/[0.05] p-6 sm:p-8"
              >
                <h3 className="font-display text-xl font-medium leading-tight text-balance text-bone sm:text-2xl">
                  {current.title}
                </h3>
                <p className="copy mt-3 text-bone/75">{current.blurb}</p>
              </div>
            </div>
          </div>
        </div>

        <Reveal className="mt-8">
          <div className="flex justify-start">
            <a
              href="/#contact"
              className="inline-flex items-center justify-center rounded-full bg-bone px-5 py-2.5 text-sm font-medium text-forest-900 transition-colors hover:bg-gold-soft"
            >
              Enquire
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
