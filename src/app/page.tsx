import Image from "next/image";
import Link from "next/link";
import { CornerTicks, Kicker, Section, SectionHeading } from "@/components/Section";
import Reveal from "@/components/Reveal";
import { events } from "@/data/site";

const quickLinks = [
  {
    href: "/about",
    title: "About the Chapter",
    text: "Who we are, our mission, and our place under the IEEE Rwanda Subsection.",
  },
  {
    href: "/membership",
    title: "Membership",
    text: "Why join IEEE GRSS, what it costs for members in Rwanda, and how to sign up in three steps.",
  },
  {
    href: "/team",
    title: "Executive Team",
    text: "The volunteers who lead the chapter's technical and student activities.",
  },
];

const news = [
  {
    src: "/images/students.jpg",
    alt: "Students working together at a computer",
    tag: "Students",
    title: "Building the next generation of geospatial engineers",
    text: "Mentorship, competitions, and student support at Rwandan universities.",
    href: "/membership",
  },
  {
    src: "/images/earth-night.jpg",
    alt: "Earth at night seen from orbit",
    tag: "Technical",
    title: "From SAR to hyperspectral and AI for Earth observation",
    text: "Talks and hands-on workshops across the breadth of remote sensing.",
    href: "/about",
  },
  {
    src: "/images/kigali.jpg",
    alt: "Kigali city skyline at sunset",
    tag: "Community",
    title: "A chapter based in Kigali, connected worldwide",
    text: "Hosted in Kigali and linked to GRSS chapters around the globe.",
    href: "/contact",
  },
];

// Focus areas scrolled in the ticker band; the full list lives on /about.
const tickerTopics = [
  "Synthetic Aperture Radar (SAR)",
  "Hyperspectral & Multispectral Imaging",
  "AI & Machine Learning for EO",
  "Land Cover & Agriculture Mapping",
  "Disaster & Climate Monitoring",
  "Lidar & Photogrammetry",
  "GNSS & Positioning",
  "UAV & Drone Remote Sensing",
];

function labelDate(iso: string) {
  const d = new Date(iso);
  return {
    day: String(d.getDate()).padStart(2, "0"),
    month: d.toLocaleDateString("en-GB", { month: "short" }),
    year: d.getFullYear(),
  };
}

function Ticker() {
  const row = (hidden: boolean) => (
    <ul
      className="flex shrink-0 items-center"
      aria-hidden={hidden || undefined}
    >
      {tickerTopics.map((t) => (
        <li
          key={t}
          className="flex items-center gap-8 whitespace-nowrap pr-8 font-mono text-xs uppercase tracking-[0.25em] text-white/80"
        >
          {t}
          <span className="h-1.5 w-1.5 rotate-45 bg-grss-red" aria-hidden />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="overflow-hidden border-y border-white/10 bg-ieee-blue py-4">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export default function Home() {
  const recent = [...events]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 2);

  return (
    <>
      {/* Full-screen hero: satellite imagery, HUD ticks, bottom-anchored type */}
      <div className="relative flex min-h-[88svh] flex-col bg-ieee-dark">
        <Image
          src="/images/satellite.jpg"
          alt="Satellite orbiting above Earth"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ieee-dark via-ieee-dark/55 to-ieee-dark/25" />
        <CornerTicks />

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-10 pt-24 md:px-8 md:pb-14">
          <p className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-accent-bright">
            <span className="h-2 w-2 bg-grss-red" aria-hidden />
            IEEE Geoscience &amp; Remote Sensing Society
          </p>
          <h1 className="mt-6 font-display text-6xl leading-[0.9] text-white sm:text-7xl md:text-[9rem]">
            Rwanda
            <br />
            Chapter
          </h1>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
            <p className="max-w-md text-base text-white/80 md:text-lg">
              Advancing remote sensing, earth observation, and geospatial
              technology in Rwanda.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://www.grss-ieee.org/membership/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-accent-bright px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.15em] text-ieee-dark transition hover:brightness-110"
              >
                Become a member
              </a>
              <Link
                href="/events"
                className="group rounded-full border border-white/40 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.15em] text-white transition hover:border-white"
              >
                Upcoming events{" "}
                <span className="inline-block text-accent-bright transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* Mission-control meta strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/15 pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 md:grid-cols-4">
            <p>Est. 2026</p>
            <p>Kigali, Rwanda</p>
            <p>1.9441° S / 30.0619° E</p>
            <p className="md:text-right">IEEE Region 8</p>
          </div>
        </div>
      </div>

      {/* Focus-area ticker */}
      <Ticker />

      {/* The Society: heading rail + numbered editorial rows */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <Kicker>The Chapter</Kicker>
            <h2 className="mt-6 font-display text-4xl text-ink md:text-6xl">
              The Society in Rwanda
            </h2>
            <p className="mt-5 text-base leading-relaxed text-body-gray md:text-lg">
              A forming chapter under the newly established IEEE Rwanda
              Subsection, growing Rwanda&apos;s earth observation community
              from Kigali.
            </p>
          </div>
          <div>
            {quickLinks.map((q, i) => (
              <Reveal key={q.href} delay={i * 80}>
                <Link
                  href={q.href}
                  className="group flex items-start gap-6 border-t border-rule py-8 transition-colors last:border-b hover:bg-surface md:gap-10 md:px-4"
                >
                  <span className="font-mono text-xs tracking-[0.2em] text-grss-red">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-2xl text-ink md:text-3xl">
                      {q.title}
                    </span>
                    <span className="mt-2 block max-w-xl text-sm leading-relaxed text-body-gray">
                      {q.text}
                    </span>
                  </span>
                  <span
                    className="mt-1 text-2xl text-accent transition-transform duration-300 group-hover:translate-x-2"
                    aria-hidden
                  >
                    →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Events: giant-date cards on a light panel band */}
      <div className="border-y border-rule bg-surface py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Kicker>Calendar</Kicker>
              <h2 className="mt-6 font-display text-4xl text-ink md:text-6xl">
                Events
              </h2>
            </div>
            <Link
              href="/events"
              className="group rounded-full border border-ink/30 px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.15em] text-ink transition hover:border-ink"
            >
              View all{" "}
              <span className="inline-block text-grss-red transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {recent.map((event, i) => {
              const d = labelDate(event.date);
              return (
                <Reveal key={event.title} delay={i * 80}>
                  <div className="group relative h-full overflow-hidden rounded-2xl bg-white p-8 transition-shadow hover:shadow-lg md:p-10">
                    {event.image && (
                      <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-xl">
                        <Image
                          src={event.image}
                          alt={event.title}
                          fill
                          sizes="(min-width: 768px) 50vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="flex items-start justify-between gap-6">
                      <p className="font-display text-7xl leading-none text-ieee-blue md:text-8xl">
                        {d.day}
                        <span className="mt-2 block font-mono text-xs font-medium uppercase tracking-[0.25em] text-body-gray">
                          {d.month} {d.year}
                        </span>
                      </p>
                      {!event.past ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-live-green/30 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-live-green">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live-green opacity-60" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-live-green" />
                          </span>
                          Upcoming
                        </span>
                      ) : (
                        <span className="rounded-full border border-rule px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-body-gray">
                          Past event
                        </span>
                      )}
                    </div>
                    <h3 className="mt-8 font-display text-2xl leading-tight text-ink md:text-3xl">
                      {event.title}
                    </h3>
                    <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-body-gray">
                      {event.location}
                    </p>
                    <Link
                      href="/events"
                      className="mt-8 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-accent hover:text-ink"
                    >
                      View event
                      <span
                        className="transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden
                      >
                        →
                      </span>
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Highlights: asymmetric bento — one tall feature + two stacked */}
      <Section>
        <SectionHeading eyebrow="Highlights" title="Chapter Highlights" />
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <Link
              href={news[0].href}
              className="group relative flex h-full min-h-[26rem] flex-col justify-end overflow-hidden rounded-2xl lg:min-h-[34rem]"
            >
              <Image
                src={news[0].src}
                alt={news[0].alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ieee-dark/95 via-ieee-dark/40 to-transparent" />
              <div className="relative p-8 md:p-10">
                <span className="rounded-full bg-accent-bright px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-ieee-dark">
                  {news[0].tag}
                </span>
                <h3 className="mt-5 max-w-md font-display text-3xl leading-tight text-white md:text-4xl">
                  {news[0].title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">
                  {news[0].text}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-accent-bright">
                  Read more
                  <span
                    className="transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden
                  >
                    →
                  </span>
                </span>
              </div>
            </Link>
          </Reveal>

          <div className="grid gap-6">
            {news.slice(1).map((n, i) => (
              <Reveal key={n.title} delay={(i + 1) * 80} className="h-full">
                <Link
                  href={n.href}
                  className="group grid h-full overflow-hidden rounded-2xl border border-rule bg-white sm:grid-cols-[minmax(10rem,14rem)_1fr]"
                >
                  <div className="relative min-h-44">
                    <Image
                      src={n.src}
                      alt={n.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col p-7 md:p-8">
                    <span className="self-start rounded-full bg-surface px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-ieee-blue">
                      {n.tag}
                    </span>
                    <h3 className="mt-4 font-display text-xl leading-tight text-ink md:text-2xl">
                      {n.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-body-gray">
                      {n.text}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-accent">
                      Read more
                      <span
                        className="transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden
                      >
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA: navy panel with earth-at-night backdrop */}
      <Section className="pt-0">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-ieee-dark px-8 py-16 md:px-16 md:py-24">
            <Image
              src="/images/earth-night.jpg"
              alt=""
              fill
              className="object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ieee-dark via-ieee-dark/70 to-transparent" />
            <CornerTicks />
            <div className="relative max-w-2xl">
              <Kicker dark>Membership</Kicker>
              <h2 className="mt-6 font-display text-4xl text-white md:text-6xl">
                Join the chapter
              </h2>
              <p className="mt-5 max-w-xl text-base text-white/75 md:text-lg">
                Join the global community of remote sensing and earth
                observation professionals and help build its home in Rwanda.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/membership"
                  className="rounded-full bg-accent-bright px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.15em] text-ieee-dark transition hover:brightness-110"
                >
                  Membership
                </Link>
                <Link
                  href="/contact"
                  className="rounded-full border border-white/40 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.15em] text-white transition hover:border-white"
                >
                  Contact us
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
