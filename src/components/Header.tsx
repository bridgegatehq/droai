import { useEffect, useState } from "react";
import { email, navItems } from "@/lib/data";

export function Header({ isDark }: { isDark: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const solid = scrolled || open;

  const shellTone = solid
    ? isDark
      ? "bg-forest-950/92 border-bone/12"
      : "bg-bone/92 border-forest-900/10"
    : "border-transparent bg-transparent";
  // Tone follows the surface beneath the floating header, solid or not.
  const wordTone = isDark ? "text-bone" : "text-forest-900";
  const linkTone = isDark ? "text-bone/80" : "text-forest-900/75";

  const close = () => setOpen(false);

  return (
    <header
      className={`no-print fixed inset-x-3 top-3 z-50 mx-auto max-w-7xl overflow-hidden rounded-[2rem] border transition-colors duration-500 sm:inset-x-6 sm:top-5 ${shellTone}`}
    >
      <div className="flex h-16 items-center justify-between gap-4 pl-5 pr-3 sm:pl-6">
        <a className="group flex items-center gap-2.5" href="/" onClick={close}>
          <span className={`font-display text-[0.95rem] tracking-[-0.01em] transition-colors ${wordTone}`}>
            Alaanuloluwa Obaisi
          </span>
          <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-gold xl:block" />
          <span className={`hidden text-xs xl:block ${wordTone} opacity-70`}>E &amp; S Specialist</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-6">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={`/${item.href}`}
              className={`relative text-[13px] font-medium tracking-[0.01em] transition-colors ${linkTone} hover:text-gold-soft`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            className={`hidden rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-300 sm:inline-flex ${
              isDark ? "bg-bone text-forest-900 hover:bg-gold-soft" : "bg-forest-800 text-bone hover:bg-forest-700"
            }`}
            href="/#contact"
          >
            Get in touch
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
              isDark ? "border-bone/30 text-bone" : "border-forest-900/20 text-forest-900"
            }`}
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-px w-4 bg-current transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden border-t transition-[max-height] duration-500 lg:hidden ${
          solid && isDark ? "border-bone/12" : "border-forest-900/10"
        } ${open ? "max-h-[32rem]" : "max-h-0 border-t-0"}`}
      >
        <nav aria-label="Mobile" className={`grid px-5 py-4 ${solid && !isDark ? "bg-bone" : ""}`}>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={`/${item.href}`}
              onClick={close}
              className={`border-b py-2.5 text-[15px] transition-colors ${
                solid && !isDark ? "border-forest-900/5 text-forest-900" : "border-forest-900/5 text-bone"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={`mailto:${email}`}
            className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-forest-800 px-5 py-2.5 text-sm font-medium text-bone"
          >
            Email
          </a>
        </nav>
      </div>
    </header>
  );
}
