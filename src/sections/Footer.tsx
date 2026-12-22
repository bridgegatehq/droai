import { email, navItems, profiles } from "@/lib/data";

export function Footer() {
  return (
    <footer className="no-print panel my-2 bg-forest-950 text-bone sm:my-3">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-lg tracking-[-0.01em]">Alaanuloluwa Obaisi</p>
            <p className="mt-2 text-sm text-gold-soft">Environmental &amp; Social Development Specialist</p>
            <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-bone/55">
              Environmental and social safeguards, climate adaptation, and natural resource governance.
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-sm font-medium text-bone/60">Navigate</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 lg:grid-cols-1">
              {navItems.map((n) => (
                <li key={n.label}>
                  <a className="text-sm text-bone/70 transition-colors hover:text-gold-soft" href={`/${n.href}`}>
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <a className="text-sm text-bone/70 transition-colors hover:text-gold-soft" href="/cv">
                  Curriculum vitae
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-bone/60">Profiles</p>
            <ul className="mt-4 space-y-2.5">
              {[
                { label: "Google Scholar", href: profiles.scholar },
                { label: "ResearchGate", href: profiles.researchgate },
                { label: "LinkedIn", href: profiles.linkedin },
                { label: "GenCGov", href: profiles.gencgov },
                {
                  label: "Amazon",
                  href: "https://www.amazon.co.uk/Climate-Adaptation-Kids-Alaanuloluwa-Obaisi-ebook/dp/B0F3DBZXGZ/",
                },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-2 text-sm text-bone/70 transition-colors hover:text-gold-soft"
                  >
                    {l.label}
                    <span
                      aria-hidden="true"
                      className="translate-y-px text-xs opacity-50 transition-transform group-hover:translate-x-0.5"
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a className="text-sm text-bone/70 transition-colors hover:text-gold-soft" href={`mailto:${email}`}>
                  {email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline-light mt-10" />

        <div className="mt-6 flex flex-col gap-4 text-xs text-bone/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Alaanuloluwa Obaisi. All rights reserved.</p>
          <p className="text-bone/45">
            Institutional marks remain the property of their respective owners and are shown for professional context only.
          </p>
        </div>
      </div>
    </footer>
  );
}
