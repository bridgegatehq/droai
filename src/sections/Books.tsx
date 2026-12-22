import { book } from "@/lib/data";
import { Reveal, SectionHeading } from "@/components/ui";

export function BookCover() {
  return (
    <div className="book-stage">
      <div className="book-3d">
        <div aria-hidden="true" className="book-back" />
        <div aria-hidden="true" className="book-pages" />
        <div
          className="@container relative aspect-2/3 w-full overflow-hidden rounded-l-sm rounded-r-md bg-forest-800 shadow-[0_30px_70px_-30px_rgba(6,19,13,0.6)]"
          role="img"
          aria-label="Cover of Climate Adaptation for Kids by Alaanuloluwa Obaisi"
        >
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-3 bg-linear-to-r from-forest-950 to-transparent opacity-70" />
          <svg aria-hidden="true" viewBox="0 0 400 600" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#16432c" />
                <stop offset="100%" stopColor="#0b1f16" />
              </linearGradient>
            </defs>
            <rect width="400" height="600" fill="url(#sky)" />
            <circle cx="300" cy="140" r="46" fill="#c19a4b" opacity="0.85" />
            <circle cx="300" cy="140" r="70" fill="#c19a4b" opacity="0.14" />
            <path d="M0 470 C 70 420, 130 470, 200 445 C 270 420, 330 465, 400 435 L400 600 L0 600 Z" fill="#1d5637" opacity="0.9" />
            <path d="M0 520 C 90 485, 150 525, 230 505 C 300 488, 350 515, 400 498 L400 600 L0 600 Z" fill="#2a6b47" opacity="0.85" />
            <g stroke="#a9bfa8" strokeWidth="2" opacity="0.5" fill="none">
              <path d="M60 560 v-34 M60 534 l-14 -12 M60 540 l14 -14" />
              <path d="M110 566 v-26 M110 548 l-11 -10 M110 552 l11 -11" />
            </g>
          </svg>
          <div className="relative flex h-full flex-col justify-between p-[10cqw] text-bone">
            <p className="text-[clamp(8px,4cqw,12px)] font-medium uppercase tracking-[0.3em] text-gold-soft">Climate Education</p>
            <div>
              <h3 className="font-display text-[14cqw] leading-[1.02] tracking-[-0.02em]">
                Climate
                <br />
                Adaptation
                <br />
                for Kids
              </h3>
              <span aria-hidden="true" className="mt-[6cqw] block h-px w-14 bg-gold-soft/70" />
              <p className="mt-[5cqw] text-[clamp(8px,4.2cqw,13px)] font-medium uppercase tracking-[0.12em] text-bone/75">
                Alaanuloluwa Obaisi
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Books() {
  return (
    <section id="books" className="panel mt-2 bg-bone-dark py-16 sm:mt-3 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Books" title="Book" />

        <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="mx-auto w-full max-w-[11rem] lg:col-span-4 lg:max-w-[16rem]">
            <Reveal>
              <BookCover />
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal>
              <p className="inline-flex rounded-full bg-bone px-3 py-1 text-xs font-medium text-forest-700">
                Kindle edition
              </p>
            </Reveal>
            <Reveal delay={60}>
              <h3 className="mt-3 font-display text-2xl font-medium leading-tight tracking-[-0.015em] text-forest-900 text-balance sm:text-3xl">
                Climate Adaptation for Kids
              </h3>
            </Reveal>
            <Reveal delay={120}>
              <p className="copy mt-3 max-w-md text-charcoal/70">
                An introduction to climate change and adaptation for young readers.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={book.amazon}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-forest-800 px-5 py-2.5 text-sm font-medium text-bone transition-colors hover:bg-forest-700"
                >
                  Amazon
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                    ↗
                  </span>
                </a>
                <a
                  className="inline-flex items-center justify-center rounded-full border border-forest-900/20 px-5 py-2.5 text-sm font-medium text-forest-900 transition-colors hover:border-forest-800"
                  href={`/${book.slug}`}
                >
                  About the book
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
