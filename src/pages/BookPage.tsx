import { book } from "@/lib/data";
import { BookCover } from "@/sections/Books";
import { Reveal } from "@/components/ui";

const chapters = [
  "What a changing climate means",
  "Weather, water, and where we live",
  "Food and farming in a warming world",
  "How communities adapt",
  "Caring for land and biodiversity",
  "Small actions that add up",
];

const readers = [
  "Young readers",
  "Parents and guardians",
  "Teachers and schools",
  "Environmental education programmes",
];

const pillars = [
  { title: "Literacy starts early", body: "Children meet climate change long before a curriculum does." },
  { title: "Adaptation is the missing half", body: "Most material explains causes. Few explain response." },
  { title: "Written from practice", body: "Examples drawn from field work, not abstraction." },
];

export function BookPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-28 pb-20 sm:px-8 sm:pt-32 lg:px-12">
      <Reveal>
        <a
          href="/#books"
          className="inline-flex items-center gap-2 rounded-full border border-forest-900/15 px-4 py-2 text-sm font-medium text-forest-900 transition-colors hover:border-forest-800"
        >
          ← Books
        </a>
      </Reveal>

      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-16">
        <div className="mx-auto w-full max-w-[11rem] lg:col-span-4 lg:max-w-[16rem]">
          <Reveal delay={60}>
            <BookCover />
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <Reveal delay={100}>
            <h1 className="font-display text-[2.25rem] font-medium leading-[1.05] tracking-[-0.025em] text-forest-900 sm:text-[3rem]">
              Climate Adaptation for Kids
            </h1>
            <p className="mt-4 text-base font-medium text-forest-600 sm:text-lg">Alaanuloluwa Obaisi</p>
            <p className="copy mt-2 text-charcoal/60">Kindle edition</p>
            <p className="copy-lg mt-5 max-w-xl text-charcoal/80">
              An introduction to climate change and adaptation for young readers.
            </p>
            <a
              href={book.amazon}
              target="_blank"
              rel="noreferrer noopener"
              className="group mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-forest-800 px-5 py-2.5 text-sm font-medium text-bone transition-colors hover:bg-forest-700"
            >
              Get the book
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                ↗
              </span>
            </a>
          </Reveal>
        </div>
      </div>

      <Reveal delay={140}>
        <div className="mt-14 rounded-[2rem] bg-bone-dark p-7 sm:p-9">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-xl font-medium text-forest-900 sm:text-2xl">Overview</h2>
            <p className="copy-sm text-charcoal/55">Inside.</p>
          </div>
          <p className="copy mt-4 max-w-2xl text-charcoal/75">
            An introduction to a changing climate, written in language young readers can hold onto. It explains what
            warming means for weather, water, food, and the places children live.
          </p>
          <p className="copy mt-3 max-w-2xl text-charcoal/75">
            It treats adaptation as something people do. Communities adjust farming, protect water, prepare for extreme
            weather, and care for the land. Written by a practitioner, from field experience.
          </p>

          <ol className="mt-8 grid gap-2.5 sm:grid-cols-2 sm:gap-3">
            {chapters.map((c, i) => (
              <li key={c} className="flex items-baseline gap-4 rounded-[1.5rem] bg-bone p-4 sm:p-5">
                <span className="font-display numeral text-xl font-medium text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-sm font-medium text-forest-900">{c}</span>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      <Reveal delay={180}>
        <div className="mt-3 sm:mt-4">
          <div className="rounded-[2rem] bg-bone-dark p-7 sm:p-9">
            <h2 className="font-display text-xl font-medium text-forest-900 sm:text-2xl">Readers</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {readers.map((r) => (
                <li
                  key={r}
                  className="rounded-full border border-forest-900/10 bg-bone px-3.5 py-1.5 text-[13px] font-medium text-forest-800"
                >
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>

      <Reveal delay={200}>
        <div className="mt-3 grid gap-3 sm:mt-4 sm:grid-cols-3 sm:gap-4">
          {pillars.map((p) => (
            <div key={p.title} className="rounded-[2rem] bg-bone-dark p-6 sm:p-7">
              <h3 className="font-display text-base font-medium leading-tight text-forest-900 sm:text-lg">{p.title}</h3>
              <p className="copy-sm mt-2 text-charcoal/70">{p.body}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={220}>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[2rem] bg-forest-800 p-7 text-bone sm:p-9">
          <div>
            <p className="font-display text-xl font-medium sm:text-2xl">Available on Amazon.</p>
            <p className="copy-sm mt-2 text-bone/70">Kindle edition</p>
          </div>
          <a
            href={book.amazon}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-bone px-5 py-2.5 text-sm font-medium text-forest-900 transition-colors hover:bg-gold-soft"
          >
            Get the book
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              ↗
            </span>
          </a>
        </div>
      </Reveal>
    </div>
  );
}
