import { useState } from "react";
import { email, profiles } from "@/lib/data";
import { Reveal, SectionHeading } from "@/components/ui";

const enquiryTypes = ["Advisory", "Safeguards review", "Research", "Policy", "Consulting", "Speaking", "Other"];

const links = [
  { label: "Email", value: email, href: `mailto:${email}`, glyph: "→" },
  { label: "LinkedIn", value: "↗", href: profiles.linkedin, glyph: "↗" },
  { label: "ResearchGate", value: "↗", href: profiles.researchgate, glyph: "↗" },
  { label: "Google Scholar", value: "↗", href: profiles.scholar, glyph: "↗" },
  { label: "GenCGov profile", value: "↗", href: profiles.gencgov, glyph: "↗" },
  { label: "Curriculum vitae", value: "→", href: "/cv", glyph: "→" },
];

const inputClass =
  "mt-2 w-full rounded-2xl border border-bone/15 bg-bone/[0.07] px-4 py-3.5 text-base text-bone transition-colors hover:border-bone/30 focus:border-gold-soft focus:outline-none";

export function Contact() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setStatus("Thank you — your message has been noted.");
      (e.target as HTMLFormElement).reset();
    }, 700);
  };

  return (
    <section id="contact" className="panel relative mt-2 overflow-hidden bg-forest-900 py-16 text-bone sm:mt-3 sm:py-20 lg:py-28">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Contact" title="Get in touch" tone="dark" />

        <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <form className="space-y-5" onSubmit={onSubmit}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block pl-1 text-[13px] font-medium text-bone/70" htmlFor="name">
                      Name
                    </label>
                    <input id="name" name="name" type="text" required maxLength={160} autoComplete="name" className={inputClass} />
                  </div>
                  <div>
                    <label className="block pl-1 text-[13px] font-medium text-bone/70" htmlFor="email">
                      Email
                    </label>
                    <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" className={inputClass} />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block pl-1 text-[13px] font-medium text-bone/70" htmlFor="organisation">
                      Organisation
                    </label>
                    <input id="organisation" name="organisation" type="text" maxLength={200} autoComplete="organization" className={inputClass} />
                  </div>
                  <div>
                    <label className="block pl-1 text-[13px] font-medium text-bone/70" htmlFor="engagementType">
                      Enquiry
                    </label>
                    <select
                      id="engagementType"
                      name="engagementType"
                      defaultValue=""
                      className={`${inputClass} appearance-none`}
                    >
                      <option value="" disabled className="bg-forest-900">
                        Select
                      </option>
                      {enquiryTypes.map((t) => (
                        <option key={t} value={t} className="bg-forest-900 text-bone">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="website">Leave this field empty</label>
                  <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                <div>
                  <label className="block pl-1 text-[13px] font-medium text-bone/70" htmlFor="message">
                    Message
                  </label>
                  <textarea id="message" name="message" required rows={5} maxLength={4000} className={`${inputClass} resize-none`} />
                </div>

                <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-bone px-8 py-3.5 text-sm font-medium text-forest-900 transition-colors hover:bg-gold-soft disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    Send
                    <span aria-hidden="true">→</span>
                  </button>
                  <p aria-live="polite" className="text-sm text-bone/70">
                    {status}
                  </p>
                </div>
              </form>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative hidden aspect-2/1 overflow-hidden rounded-[2rem] sm:block lg:aspect-4/3">
                <img
                  src="images/oai2.jpg"
                  alt="Alaanuloluwa Obaisi"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-[50%_35%] lg:object-[50%_20%]"
                />
              </div>
            </Reveal>
            <Reveal delay={80}>
              <ul className="grid gap-2 sm:mt-3 sm:grid-cols-2">
                {links.map((l) => (
                  <li key={l.label} className="first:sm:col-span-2">
                    <a
                      href={l.href}
                      {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                      className="group flex h-full items-center justify-between gap-4 rounded-2xl bg-bone/[0.07] px-5 py-4 transition-colors hover:bg-bone/12"
                    >
                      <span className="text-[13px] text-bone/65">{l.label}</span>
                      <span className="min-w-0 break-words text-sm text-bone transition-colors group-hover:text-gold-soft">
                        {l.value}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
