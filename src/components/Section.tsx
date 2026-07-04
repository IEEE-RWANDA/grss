import type { ReactNode } from "react";

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 md:px-8">{children}</div>
    </section>
  );
}

/* Micro-label device used everywhere: red square, mono uppercase label,
   hairline rule running to the edge of the column. */
export function Kicker({
  children,
  dark = false,
}: {
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.3em] ${
        dark ? "text-white/60" : "text-body-gray"
      }`}
    >
      <span className="h-2 w-2 shrink-0 bg-grss-red" aria-hidden />
      <span className="shrink-0">{children}</span>
      <span
        className={`h-px flex-1 ${dark ? "bg-white/15" : "bg-rule"}`}
        aria-hidden
      />
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-12 md:mb-16">
      {eyebrow && <Kicker dark={dark}>{eyebrow}</Kicker>}
      <h2
        className={`mt-6 font-display text-4xl md:text-6xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 max-w-2xl text-base leading-relaxed md:text-lg ${
            dark ? "text-white/75" : "text-body-gray"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* HUD-style corner tick marks for dark panels and heroes. */
export function CornerTicks({ className = "" }: { className?: string }) {
  const tick = "absolute h-4 w-4 border-white/30";
  return (
    <div className={`pointer-events-none absolute inset-5 ${className}`} aria-hidden>
      <span className={`${tick} left-0 top-0 border-l border-t`} />
      <span className={`${tick} right-0 top-0 border-r border-t`} />
      <span className={`${tick} bottom-0 left-0 border-b border-l`} />
      <span className={`${tick} bottom-0 right-0 border-b border-r`} />
    </div>
  );
}

/* Inner-page header: full-bleed navy, mono breadcrumb, oversized title. */
export function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="relative overflow-hidden bg-ieee-dark text-white">
      <CornerTicks />
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-24 md:px-8 md:pb-24 md:pt-32">
        {eyebrow && (
          <p className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-white/60">
            <span className="h-2 w-2 bg-grss-red" aria-hidden />
            Home <span className="text-accent-bright">/</span> {eyebrow}
          </p>
        )}
        <h1 className="mt-8 max-w-4xl font-display text-5xl leading-[0.95] md:text-8xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-2xl text-base text-white/75 md:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
