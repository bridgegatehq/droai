import {
  about,
  email,
  expertise,
  experienceCards,
  fundingInstitutions,
  profiles,
  qualifications,
  researchTopics,
  sectors,
} from "@/lib/data";
import { Reveal } from "@/components/ui";

function Block({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 first:mt-0">
      <Reveal>
        <h2 className="font-display text-[1.35rem] font-medium tracking-[-0.015em] text-forest-900 sm:text-2xl">
          {heading}
        </h2>
      </Reveal>
      <div className="hairline mt-4" />
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function CvPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-28 pb-20 sm:px-8 sm:pt-32 lg:px-12">
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-forest-900/15 px-4 py-2 text-sm font-medium text-forest-900 transition-colors hover:border-forest-800"
          >
            ← Portfolio
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-4 py-2 text-sm font-medium text-bone transition-colors hover:bg-forest-700"
          >
            Download as PDF
            <span aria-hidden="true">↓</span>
          </button>
        </div>
      </Reveal>

      <Reveal delay={60}>
        <header className="mt-8">
          <h1 className="font-display text-[2.25rem] font-medium leading-[1.05] tracking-[-0.025em] text-forest-900 sm:text-[3rem]">
            Alaanuloluwa Obaisi
          </h1>
          <p className="mt-3 text-base font-medium text-forest-600 sm:text-lg">
            Environmental &amp; Social Development Specialist
          </p>
          <p className="copy mt-3 text-charcoal/70">
            {email} <span aria-hidden="true">/</span> United Kingdom . Nigeria . Global
          </p>
        </header>
      </Reveal>

      <Reveal delay={100}>
        <div className="mt-8 rounded-[2rem] bg-bone-dark p-6 sm:p-8">
          <h2 className="font-display text-lg font-medium text-forest-900">Professional profile</h2>
          <p className="copy mt-3 text-charcoal/75">
            Environmental and social development specialist with over 12 years of experience identifying, managing, and
            mitigating environmental and social risks associated with development programmes and infrastructure
            projects. Contributed to projects funded by leading international development institutions, including
            the World Bank, Agence Française de Développement (AFD), the Islamic Development Bank (IsDB), and the United
            Nations Development Programme (UNDP).
          </p>
          <p className="copy mt-3 text-charcoal/75">
            Extensive expertise in the preparation and implementation of Environmental and Social Management Plans
            (ESMPs), Environmental and Social Impact Assessments (ESIAs), Resettlement Action Plans (RAPs), Grievance
            Redress Mechanisms (GRMs), and frameworks for the prevention of and response to Gender-Based Violence
            (GBV), Sexual Exploitation and Abuse, and Sexual Harassment (SEAH). Professional capabilities also include
            monitoring and evaluation, stakeholder engagement, social safeguards, and regulatory compliance.
          </p>
          <p className="copy mt-3 text-charcoal/75">{about.principle}</p>
        </div>
      </Reveal>

      <Block heading="Education">
        <div>
          <p className="text-sm font-medium text-forest-900">MSc Environment and Resource Management</p>
          <p className="mt-1 text-[13px] text-charcoal/65">University of Essex</p>
        </div>
      </Block>

      <Block heading="Experience">
        <ul className="grid gap-6 sm:grid-cols-2">
          {experienceCards.map((item, i) => (
            <li
              key={`${item.title}-${item.subtitle}-${i}`}
              className="flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-7 shadow-[0_8px_30px_rgb(0,0,0,0.05)] border border-forest-900/[0.04]"
            >
              <div>
                {item.logo ? (
                  <div className="mb-4 flex min-h-[36px] items-center">{item.logo}</div>
                ) : (
                  <div className="mb-4 min-h-[36px]" />
                )}
                <h3 className="font-display text-lg font-semibold leading-snug text-forest-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#b05d3b]">{item.subtitle}</p>
                <div className="mt-3 space-y-1.5 text-sm leading-relaxed text-charcoal/75">
                  {item.bullets.map((b, bi) => (
                    <p key={bi}>{b}</p>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Block>

      <Block heading="Appointments">
        <ul className="grid gap-3 sm:grid-cols-2">
          {qualifications.map((q) => (
            <li key={`${q.title}-${q.org}`} className="rounded-[1.5rem] bg-bone-dark p-5">
              <p className="text-sm font-medium text-forest-900">{q.title}</p>
              <p className="mt-1 text-[13px] text-charcoal/65">{q.org}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block heading="Areas of expertise">
        <ul className="flex flex-wrap gap-2">
          {expertise.map((e) => (
            <li
              key={e.title}
              className="rounded-full border border-forest-900/10 bg-bone px-3.5 py-1.5 text-[13px] font-medium text-forest-800"
            >
              {e.title}
            </li>
          ))}
        </ul>
      </Block>

      <Block heading="Sectors">
        <ul className="flex flex-wrap gap-2">
          {sectors.map((s) => (
            <li
              key={s}
              className="rounded-full border border-forest-900/10 bg-bone px-3.5 py-1.5 text-[13px] font-medium text-forest-800"
            >
              {s}
            </li>
          ))}
        </ul>
      </Block>

      <Block heading="Research">
        <ul className="flex flex-wrap gap-2">
          {researchTopics.map((t) => (
            <li
              key={t}
              className="rounded-full border border-forest-900/10 bg-bone px-3.5 py-1.5 text-[13px] font-medium text-forest-800"
            >
              {t}
            </li>
          ))}
        </ul>
      </Block>

      <Block heading="Publication">
        <div className="rounded-[1.75rem] bg-bone-dark p-5 sm:p-6">
          <p className="inline-flex rounded-full bg-bone px-3 py-1 text-xs font-medium text-forest-700">Kindle edition</p>
          <p className="mt-3 font-display text-lg font-medium text-forest-900">Climate Adaptation for Kids</p>
          <a
            href="https://www.amazon.co.uk/Climate-Adaptation-Kids-Alaanuloluwa-Obaisi-ebook/dp/B0F3DBZXGZ/"
            target="_blank"
            rel="noreferrer noopener"
            className="group mt-3 inline-flex items-center gap-2 text-sm font-medium text-forest-700 hover:text-forest-900"
          >
            Amazon
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              ↗
            </span>
          </a>
        </div>
      </Block>

      <Block heading="Institutional context">
        <p className="copy-sm text-charcoal/65">
          International institutions whose funded programmes this work has supported:
        </p>
        <div className="mt-5">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {fundingInstitutions.map((item) => (
              <li
                key={item.label}
                className="logo-tile rounded-[1.5rem] border border-forest-900/8 bg-white p-4"
              >
                <span className="grid w-full place-items-center h-12">{item.node}</span>
                <span className="sr-only">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </Block>

      <Block heading="Profiles">
        <ul className="grid gap-2 sm:grid-cols-2">
          {[
            { label: "Google Scholar", href: profiles.scholar },
            { label: "ResearchGate", href: profiles.researchgate },
            { label: "LinkedIn", href: profiles.linkedin },
            { label: "GenCGov", href: profiles.gencgov },
          ].map((l) => (
            <li key={l.label} className="rounded-[1.5rem] bg-bone-dark p-4">
              <a
                href={l.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-2 text-sm font-medium text-forest-800 hover:text-forest-950"
              >
                {l.label}
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Block>
    </div>
  );
}
