import { useEffect, useRef, useState, type ReactNode } from "react";

/* ------------------------------ Scroll reveal ------------------------------ */

export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "p" | "span";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={`reveal ${shown ? "reveal-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------ Section header ----------------------------- */

export function Eyebrow({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium ${
        tone === "light" ? "bg-forest-700/10 text-forest-700" : "bg-bone/10 text-gold-soft"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${tone === "light" ? "bg-gold" : "bg-gold-soft"}`}
      />
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  tone = "light",
}: {
  eyebrow: string;
  title: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className="max-w-3xl">
      <Reveal>
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={60}>
        <h2
          className={`mt-3 font-display text-[1.875rem] font-medium leading-[1.12] tracking-[-0.02em] text-balance sm:text-[2.5rem] lg:text-[3rem] ${
            tone === "light" ? "text-forest-900" : "text-bone"
          }`}
        >
          {title}
        </h2>
      </Reveal>
    </div>
  );
}

/* --------------------------- Institution logo band ------------------------- */

export function LogoBand({
  items,
  tone = "light",
  columnsClass = "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
  tileClass = "aspect-[16/9]",
}: {
  items: { node: ReactNode; label: string }[];
  tone?: "light" | "dark";
  columnsClass?: string;
  tileClass?: string;
}) {
  return (
    <ul className={`grid gap-2.5 sm:gap-3 ${columnsClass}`}>
      {items.map((item) => (
        <li
          key={item.label}
          className={`logo-tile rounded-[1.5rem] border p-3 sm:rounded-[1.75rem] sm:p-4 ${
            tone === "light"
              ? "border-forest-900/8 bg-bone"
              : "border-bone/12 bg-bone/[0.06]"
          }`}
        >
          <span className={`grid place-items-center w-full ${tileClass}`}>{item.node}</span>
          <span className="sr-only">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}

/* --------------------------------- Buttons -------------------------------- */

export function PillButton({
  href,
  children,
  variant = "solid",
  external = false,
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline-light" | "outline-dark" | "ghost-light";
  external?: boolean;
  onClick?: () => void;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300";
  const variants: Record<string, string> = {
    solid: "bg-bone text-forest-900 hover:bg-gold-soft",
    "outline-light": "border border-bone/35 text-bone hover:border-gold-soft hover:text-gold-soft",
    "outline-dark": "border border-forest-900/20 text-forest-900 hover:border-forest-800",
    "ghost-light": "px-2 text-bone/70 underline-offset-4 hover:text-gold-soft hover:underline",
  };
  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      className={`${base} ${variants[variant]}`}
    >
      {children}
    </a>
  );
}
