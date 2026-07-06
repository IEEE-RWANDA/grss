import type { Metadata } from "next";
import Image from "next/image";
import { Kicker, PageHero, Section } from "@/components/Section";
import Reveal from "@/components/Reveal";
import { events, type EventItem } from "@/data/site";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming and past events of the IEEE GRSS Rwanda Chapter: workshops, technical talks, and networking.",
};

/* Timeline entry: mono date rail on the left, node dot, content right. */
function EventRow({ event }: { event: EventItem }) {
  const d = new Date(event.date);
  return (
    <div className="group relative grid gap-4 pb-14 pl-8 sm:grid-cols-[8rem_1fr] sm:gap-10 sm:pl-12 md:grid-cols-[11rem_1fr]">
      {/* node on the timeline rail */}
      <span
        className="absolute left-0 top-2.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-grss-red bg-white"
        aria-hidden
      />
      <div>
        <p className="font-display text-5xl leading-none text-ieee-blue md:text-6xl">
          {String(d.getDate()).padStart(2, "0")}
        </p>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.25em] text-body-gray">
          {d.toLocaleDateString("en-GB", { month: "short" })} {d.getFullYear()}
        </p>
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="font-display text-2xl leading-tight text-ink md:text-3xl">
            {event.title}
          </h3>
          {!event.past && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-live-green/30 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-live-green">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live-green opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-live-green" />
              </span>
              Upcoming
            </span>
          )}
        </div>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.25em] text-body-gray">
          {event.location}
        </p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-body-gray">
          {event.description}
        </p>
        {event.image && (
          <div className="relative mt-6 aspect-video w-full max-w-3xl overflow-hidden rounded-xl">
            <Image
              src={event.image}
              alt={event.title}
              fill
              sizes="(min-width: 768px) 60vw, 100vw"
              className="object-cover"
            />
          </div>
        )}
        {event.registrationUrl && (
          <a
            href={event.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-full bg-accent px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.15em] text-white transition hover:brightness-110"
          >
            Register →
          </a>
        )}
      </div>
    </div>
  );
}

function Timeline({ items }: { items: EventItem[] }) {
  return (
    <div className="relative border-l border-rule">
      {items.map((event) => (
        <Reveal key={event.title}>
          <EventRow event={event} />
        </Reveal>
      ))}
    </div>
  );
}

export default function EventsPage() {
  const upcoming = events
    .filter((e) => !e.past)
    .sort((a, b) => a.date.localeCompare(b.date));
  const past = events
    .filter((e) => e.past)
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Talks, workshops & sessions"
        subtitle="Open to members, students, and the wider tech community, in Kigali and online."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_2.4fr] lg:gap-24">
          <div>
            <div className="lg:sticky lg:top-36">
              <Kicker>Calendar</Kicker>
              <h2 className="mt-6 font-display text-4xl text-ink md:text-5xl">
                Upcoming
              </h2>
            </div>
          </div>
          <div>
            {upcoming.length > 0 ? (
              <Timeline items={upcoming} />
            ) : (
              <div className="rounded-2xl border border-dashed border-rule bg-surface p-12 text-center">
                <p className="font-display text-xl text-ink">
                  No upcoming events scheduled yet
                </p>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-body-gray">
                  New events will be announced here and through the{" "}
                  <a
                    href="https://www.grss-ieee.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-ieee-blue hover:underline"
                  >
                    IEEE GRSS
                  </a>{" "}
                  community. Check back soon.
                </p>
              </div>
            )}
          </div>
        </div>
      </Section>

      {past.length > 0 && (
        <Section className="border-t border-rule bg-surface">
          <div className="grid gap-10 lg:grid-cols-[1fr_2.4fr] lg:gap-24">
            <div>
              <div className="lg:sticky lg:top-36">
                <Kicker>Archive</Kicker>
                <h2 className="mt-6 font-display text-4xl text-ink md:text-5xl">
                  Past events
                </h2>
              </div>
            </div>
            <Timeline items={past} />
          </div>
        </Section>
      )}
    </>
  );
}
