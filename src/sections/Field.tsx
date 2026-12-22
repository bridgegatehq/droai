import { useCallback, useEffect, useState } from "react";
import { fieldImages } from "@/lib/data";
import { Reveal, SectionHeading } from "@/components/ui";

export function Field() {
  const [index, setIndex] = useState(0);
  const total = fieldImages.length;

  const go = useCallback((n: number) => setIndex(((n % total) + total) % total), [total]);

  useEffect(() => {
    const t = window.setInterval(() => setIndex((i) => (i + 1) % total), 6000);
    return () => window.clearInterval(t);
  }, [total]);

  return (
    <section id="field" className="bg-bone py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Field" title="Field work" />

        <Reveal>
          <div
            className="mx-auto mt-8 max-w-4xl lg:mt-12"
            role="region"
            aria-roledescription="carousel"
            aria-label="Field work photographs"
          >
            <div className="relative aspect-4/3 touch-pan-y overflow-hidden rounded-[1.75rem] bg-forest-950 shadow-[0_24px_60px_-30px_rgba(6,19,13,0.55)] ring-1 ring-forest-900/10 sm:rounded-[2.5rem]">
              {fieldImages.map((img, i) => (
                <div
                  key={img.src}
                  aria-hidden={i !== index}
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${total}`}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    i === index ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <img
                    src={img.src}
                    alt=""
                    aria-hidden="true"
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-forest-950/35" />
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.35)] contrast-105 saturate-[1.08] brightness-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 bg-linear-to-t from-forest-950/85 via-forest-950/25 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
                    <p className="copy-sm max-w-lg font-medium text-bone">{img.alt}</p>
                    <p className="shrink-0 text-xs font-medium text-bone/60">
                      {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                    </p>
                  </div>
                </div>
              ))}

              <button
                type="button"
                aria-label="Previous image"
                onClick={() => go(index - 1)}
                className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-bone/25 bg-forest-950/45 text-bone backdrop-blur-sm transition-colors hover:border-gold-soft hover:text-gold-soft"
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => go(index + 1)}
                className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-bone/25 bg-forest-950/45 text-bone backdrop-blur-sm transition-colors hover:border-gold-soft hover:text-gold-soft"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>

            <div className="mt-4 flex items-center justify-center gap-1.5">
              {fieldImages.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  aria-label={`Show image ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => go(i)}
                  className="group flex h-6 items-center px-1"
                >
                  <span
                    className={`block h-[3px] rounded-full transition-all duration-500 ${
                      i === index ? "w-6 bg-forest-700" : "w-3 bg-forest-900/20 group-hover:bg-forest-900/40"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <p className="copy-sm mx-auto mt-6 max-w-4xl text-charcoal/65">
          Photographs from monitoring, consultation and supervision assignments. Identities are withheld where consent
          was not given.
        </p>
      </div>
    </section>
  );
}
