"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/team", label: "Team" },
  { href: "/membership", label: "Membership" },
  { href: "/contact", label: "Contact" },
];

const utilityLinks = [
  { href: "https://www.ieee.org", label: "IEEE.org" },
  { href: "https://www.grss-ieee.org", label: "GRSS-IEEE.org" },
  { href: "https://ieeexplore.ieee.org", label: "IEEE Xplore" },
  { href: "https://www.ieeer8.org", label: "IEEE Region 8" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-ieee-dark text-white">
      {/* Utility strip */}
      <div className="hidden border-b border-white/10 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 md:px-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/45">
            IEEE Geoscience &amp; Remote Sensing Society
          </p>
          <ul className="flex items-center gap-6">
            {utilityLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55 transition-colors hover:text-accent-bright"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Main bar */}
      <nav className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={() => setOpen(false)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/grss-logo.png"
              alt="IEEE Geoscience &amp; Remote Sensing Society"
              className="h-10 w-auto rounded-sm bg-white p-1"
            />
            <span className="leading-tight">
              <span className="block font-display text-lg tracking-tight text-white">
                GRSS Rwanda
              </span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.3em] text-white/50">
                Student Community
              </span>
            </span>
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`group relative font-mono text-xs uppercase tracking-[0.2em] transition-colors ${
                      active ? "text-white" : "text-white/60 hover:text-white"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-2 left-0 h-0.5 bg-grss-red transition-all duration-300 ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                      aria-hidden
                    />
                  </Link>
                </li>
              );
            })}
            <li>
              <a
                href="https://www.grss-ieee.org/membership/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-accent-bright px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.15em] text-ieee-dark transition hover:brightness-110"
              >
                Join GRSS
              </a>
            </li>
          </ul>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              {open ? (
                <path strokeLinecap="round" d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Full-screen mobile menu: giant editorial links */}
      {open && (
        <div className="fixed inset-x-0 bottom-0 top-[73px] z-40 flex flex-col bg-ieee-dark md:hidden">
          <ul className="flex-1 overflow-y-auto px-5 pt-6">
            {links.map((link, i) => (
              <li key={link.href} className="border-b border-white/10">
                <Link
                  href={link.href}
                  className="flex items-baseline gap-4 py-5"
                  onClick={() => setOpen(false)}
                >
                  <span className="font-mono text-[10px] tracking-[0.2em] text-white/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-4xl text-white">
                    {link.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="px-5 pb-8">
            <a
              href="https://www.grss-ieee.org/membership/"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-full bg-accent-bright py-4 text-center font-mono text-sm font-bold uppercase tracking-[0.15em] text-ieee-dark"
            >
              Join GRSS
            </a>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {utilityLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
