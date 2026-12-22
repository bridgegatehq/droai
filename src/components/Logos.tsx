/**
 * Attached institution logos as requested by the user.
 * Exactly preserves the original attached marks, proportions and colors.
 */

type LogoImgProps = {
  className?: string;
  alt?: string;
  title?: string;
};

/* ----------------------------- World Bank Group ---------------------------- */

export function WorldBankLogo({ className = "h-12", alt = "World Bank Group", title }: LogoImgProps) {
  return (
    <img
      src="/logos/worldbank.png"
      alt={alt}
      title={title || alt}
      loading="lazy"
      decoding="async"
      className={`${className} w-auto max-w-full object-contain object-left`}
    />
  );
}

/* --------------------------- African Development Bank ---------------------- */

export function AfdbLogo({ className = "h-14", alt = "African Development Bank Group", title }: LogoImgProps) {
  return (
    <img
      src="/logos/afdb.png"
      alt={alt}
      title={title || alt}
      loading="lazy"
      decoding="async"
      className={`${className} w-auto max-w-full object-contain object-left`}
    />
  );
}

/* ----------------------------------- AFD ---------------------------------- */

export function AfdLogo({ className = "h-12", alt = "Agence Française de Développement", title }: LogoImgProps) {
  return (
    <img
      src="/logos/afd.png"
      alt={alt}
      title={title || alt}
      loading="lazy"
      decoding="async"
      className={`${className} w-auto max-w-full object-contain object-left`}
    />
  );
}

/* ---------------------------------- IsDB ---------------------------------- */

export function IsdbLogo({ className = "h-14", alt = "Islamic Development Bank", title }: LogoImgProps) {
  return (
    <img
      src="/logos/isdb.png"
      alt={alt}
      title={title || alt}
      loading="lazy"
      decoding="async"
      className={`${className} w-auto max-w-full object-contain object-left`}
    />
  );
}

/* ---------------------------------- UNDP ---------------------------------- */

export function UndpLogo({ className = "h-12", alt = "United Nations Development Programme", title }: LogoImgProps) {
  return (
    <img
      src="/logos/undp.svg"
      alt={alt}
      title={title || alt}
      loading="lazy"
      decoding="async"
      className={`${className} w-auto max-w-full object-contain object-left`}
    />
  );
}

/* ----------------------------- University of Essex ------------------------- */

export function EssexLogo({ className = "h-12", alt = "University of Essex", title }: LogoImgProps) {
  return (
    <img
      src="/logos/essex.svg"
      alt={alt}
      title={title || alt}
      loading="lazy"
      decoding="async"
      className={`${className} w-auto max-w-full object-contain object-left`}
    />
  );
}

/* --------------------------- University of Bradford ------------------------ */

export function BradfordLogo({ className = "h-12", alt = "University of Bradford", title }: LogoImgProps) {
  return (
    <img
      src="/logos/bradford.png"
      alt={alt}
      title={title || alt}
      loading="lazy"
      decoding="async"
      className={`${className} w-auto max-w-full object-contain object-left`}
    />
  );
}

/* ----------------------------- Afe Babalola Univ. -------------------------- */

export function AbuadLogo({ className = "h-14", alt = "Afe Babalola University", title }: LogoImgProps) {
  return (
    <img
      src="/logos/abuad.png"
      alt={alt}
      title={title || alt}
      loading="lazy"
      decoding="async"
      className={`${className} w-auto max-w-full object-contain object-left`}
    />
  );
}

export function AbuadMark({ className = "h-8", title = "Afe Babalola University" }: LogoImgProps) {
  return <AbuadLogo className={className} alt={title} title={title} />;
}

/* ------------------------------- GenCGov mark ------------------------------ */

export function GencgovLogo({
  tone = "light",
  className = "h-12",
  alt = "Gender Inclusive Climate Change Governance (GenCGov)",
  title,
}: {
  tone?: "light" | "dark";
  className?: string;
  alt?: string;
  title?: string;
}) {
  const src = tone === "light" ? "/logos/gencgov-light.png" : "/logos/gencgov-dark.png";
  return (
    <img
      src={src}
      alt={alt}
      title={title || alt}
      loading="lazy"
      decoding="async"
      className={`${className} w-auto max-w-full object-contain object-left`}
    />
  );
}

/* ----------------------------- Thomas Chase Africa ------------------------- */

export function ThomasChaseLogo({ className = "h-14", alt = "Thomas Chase Africa Ltd", title }: LogoImgProps) {
  return (
    <img
      src="/logos/thomaschase.png"
      alt={alt}
      title={title || alt}
      loading="lazy"
      decoding="async"
      className={`${className} w-auto max-w-full object-contain object-left`}
    />
  );
}

/* ----------------------------------- Dar ---------------------------------- */

export function DarLogo({ className = "h-16", alt = "Dar, a Sidara company", title }: LogoImgProps) {
  return (
    <img
      src="/logos/dar.png"
      alt={alt}
      title={title || alt}
      loading="lazy"
      decoding="async"
      className={`${className} w-auto max-w-full object-contain object-left`}
    />
  );
}

/* ------------------------------ License marks ----------------------------- */

export function StanfordLogo({ className = "h-9", alt = "Stanford University", title }: LogoImgProps) {
  return (
    <img
      src="/logos/stanford-s.svg"
      alt={alt}
      title={title || alt}
      loading="lazy"
      decoding="async"
      className={`${className} w-auto object-contain`}
    />
  );
}

export function CfiLogo({ className = "h-9", alt = "Corporate Finance Institute", title }: LogoImgProps) {
  return (
    <img
      src="/logos/cfi.svg"
      alt={alt}
      title={title || alt}
      loading="lazy"
      decoding="async"
      className={`${className} w-auto object-contain`}
    />
  );
}

export function UnitarLogo({ className = "h-9", alt = "UNITAR", title }: LogoImgProps) {
  return (
    <img
      src="/logos/unitar.png"
      alt={alt}
      title={title || alt}
      loading="lazy"
      decoding="async"
      className={`${className} w-auto object-contain`}
    />
  );
}

export function IrcaLogo({ className = "h-8", alt = "IRCA Global Group", title }: LogoImgProps) {
  return (
    <img
      src="/logos/irca.svg"
      alt={alt}
      title={title || alt}
      loading="lazy"
      decoding="async"
      className={`${className} w-auto object-contain`}
    />
  );
}

// Aliases for compatibility
export const WorldBankMark = WorldBankLogo;
export const AfdbMark = AfdbLogo;
export const AfdMark = AfdLogo;
export const IsdbMark = IsdbLogo;
export const UndpMark = UndpLogo;
export const EssexMark = EssexLogo;
export const BradfordMark = BradfordLogo;
export const GencgovMark = GencgovLogo;
