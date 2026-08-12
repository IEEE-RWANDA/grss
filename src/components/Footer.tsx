import Link from "next/link";

const communityLinks = [
  { href: "/about", label: "About the Community" },
  { href: "/events", label: "Events" },
  { href: "/team", label: "Student Leadership" },
  { href: "/membership", label: "Membership" },
  { href: "/contact", label: "Contact" },
];

const ieeeLinks = [
  { href: "https://www.ieee.org", label: "IEEE.org" },
  { href: "https://www.grss-ieee.org", label: "IEEE Geoscience & Remote Sensing Society" },
  { href: "https://ieeexplore.ieee.org", label: "IEEE Xplore" },
  { href: "https://www.ieee.org/membership/join", label: "Join IEEE" },
];

const legalLinks = [
  {
    href: "https://www.ieee.org/security-privacy.html",
    label: "IEEE Privacy Policy",
  },
  {
    href: "https://www.ieee.org/accessibility-statement.html",
    label: "Accessibility",
  },
  {
    href: "https://www.ieee.org/about/corporate/governance/p9-26.html",
    label: "Nondiscrimination Policy",
  },
  {
    href: "https://www.ieee.org/about/ethics/index.html",
    label: "IEEE Ethics Reporting",
  },
];

export default function Footer() {
  return (
    <footer className="mt-auto overflow-hidden bg-ieee-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-8">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/grss-logo.png"
            alt="IEEE Geoscience &amp; Remote Sensing Society"
            className="mb-5 h-14 w-auto rounded-sm bg-white p-1.5"
          />
          <p className="max-w-xs text-sm leading-relaxed text-white/60">
            Advancing remote sensing, earth observation, and geospatial
            technology in Rwanda, under the IEEE Rwanda Subsection.
          </p>
          <a
            href="https://www.grss-ieee.org"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-accent-bright"
          >
            Visit grss-ieee.org
            <span aria-hidden>→</span>
          </a>
        </div>

        <div>
          <h3 className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-white/45">
            <span className="h-1.5 w-1.5 bg-grss-red" aria-hidden />
            Community
          </h3>
          <ul className="space-y-3 text-sm text-white/70">
            {communityLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-accent-bright">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-white/45">
            <span className="h-1.5 w-1.5 bg-grss-red" aria-hidden />
            IEEE Resources
          </h3>
          <ul className="space-y-3 text-sm text-white/70">
            {ieeeLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-accent-bright"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-white/45">
            <span className="h-1.5 w-1.5 bg-grss-red" aria-hidden />
            Get in Touch
          </h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li>Carnegie Mellon University Africa</li>
            <li>Kigali, Rwanda</li>
            <li>
              <a
                href="mailto:grss.rwanda@ieee.org"
                className="transition-colors hover:text-accent-bright"
              >
                grss.rwanda@ieee.org
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 md:px-8 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/45 transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 font-mono text-[10px] uppercase tracking-[0.15em] text-white/45">
            <p>
              © {new Date().getFullYear()} IEEE GRSS Rwanda. All
              rights reserved.
            </p>
            <p>IEEE Rwanda Subsection · Region 8</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
