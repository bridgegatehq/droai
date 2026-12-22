import { useEffect, useState } from "react";
import { affiliations, hero } from "@/lib/data";

export function Hero() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 60);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <section
      id="top"
      className="panel relative isolate mt-2 flex min-h-[calc(100svh-1rem)] flex-col overflow-hidden bg-forest-950 text-bone sm:mt-3 sm:min-h-[44rem] lg:min-h-[calc(100svh-1.5rem)]"
    >
      <div className="absolute inset-0 -z-10 lg:left-auto lg:w-[62%]">
        <img
          src="images/oai9.jpg"
          alt="Alaanuloluwa Obaisi, Environmental & Social Development Specialist"
          className="h-full w-full object-cover object-[50%_12%] sm:object-[50%_18%]"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-forest-950 via-forest-950/80 to-forest-950/20 lg:hidden"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden lg:block"
        style={{
          backgroundImage:
            "linear-gradient(90deg, var(--color-forest-950) 38%, rgba(6,19,13,0.88) 52%, rgba(6,19,13,0.35) 72%, rgba(6,19,13,0.15) 100%), linear-gradient(0deg, rgba(6,19,13,0.75) 0%, transparent 30%)",
        }}
      />

      <div className="mx-auto flex w-full max-w-7xl grow flex-col justify-end px-5 pb-10 pt-28 sm:px-8 sm:pb-14 lg:justify-center lg:px-12 lg:pb-16 lg:pt-32">
        <div className="max-w-xl">
          <div className={ready ? "reveal reveal-in" : "reveal"}>
            <p className="text-sm font-medium text-gold-soft">{hero.role}</p>
          </div>
          <div className={ready ? "reveal reveal-in" : "reveal"} style={{ transitionDelay: "80ms" }}>
            <h1 className="mt-4 font-display text-[2.5rem] font-medium leading-[1.02] tracking-[-0.025em] sm:text-[3.5rem] lg:text-[4.5rem]">
              {hero.name}
            </h1>
          </div>
          <div className={ready ? "reveal reveal-in" : "reveal"} style={{ transitionDelay: "160ms" }}>
            <p className="copy mt-4 max-w-md text-bone/80 sm:text-base sm:leading-relaxed">{hero.lede}</p>
          </div>
          <div className={ready ? "reveal reveal-in" : "reveal"} style={{ transitionDelay: "240ms" }}>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                className="inline-flex items-center justify-center rounded-full bg-bone px-5 py-2.5 text-sm font-medium text-forest-900 transition-colors duration-300 hover:bg-gold-soft"
                href="/#research"
              >
                Publications
              </a>
              <a
                className="inline-flex items-center justify-center rounded-full border border-bone/35 px-5 py-2.5 text-sm font-medium text-bone transition-colors duration-300 hover:border-gold-soft hover:text-gold-soft"
                href="/#contact"
              >
                Contact
              </a>
              <a
                className="inline-flex items-center justify-center px-2 py-2.5 text-sm text-bone/70 underline-offset-4 transition-colors hover:text-gold-soft hover:underline"
                href="/cv"
              >
                CV
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-bone/10 bg-forest-950/60">
        {/* Mobile: marquee */}
        <div className="affiliations-marquee overflow-hidden py-4 sm:hidden" aria-label="Affiliations">
          <div className="affiliations-track flex w-max">
            {[0, 1].map((dup) => (
              <div className="flex shrink-0 items-center" key={dup} aria-hidden={dup === 1}>
                {affiliations.map((a) => (
                  <span
                    key={a}
                    className="whitespace-nowrap pr-8 text-[13px] font-medium text-bone/65"
                  >
                    {a}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        {/* Tablet and up: static row */}
        <div className="mx-auto hidden max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-4 sm:flex sm:px-8 lg:gap-x-10 lg:px-12">
          {affiliations.map((a) => (
            <span key={a} className="text-[13px] font-medium text-bone/65">
              {a}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
