import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CornerTicks, Kicker, PageHero, Section } from "@/components/Section";
import Reveal from "@/components/Reveal";
import { team } from "@/data/site";

export const metadata: Metadata = {
  title: "Executive Team",
  description:
    "Meet the executive committee of the IEEE GRSS Rwanda Chapter.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Team"
        title="Executive committee"
        subtitle="The volunteers who lead the chapter's activities."
      />

      {/* Roster: editorial index rows, not cards */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_2.2fr] lg:gap-24">
          <div>
            <div className="lg:sticky lg:top-36">
              <Kicker>Leadership</Kicker>
              <h2 className="mt-6 font-display text-4xl text-ink md:text-5xl">
                The people behind the chapter
              </h2>
              <p className="mt-5 text-base leading-relaxed text-body-gray">
                Chapter officers are IEEE GRSS members serving Rwanda&apos;s
                geospatial and remote sensing community.
              </p>
            </div>
          </div>
          <div>
            {team.map((member, i) => (
              <Reveal key={member.role} delay={i * 60}>
                <div className="group flex items-center gap-6 border-t border-rule py-6 transition-colors last:border-b hover:bg-surface md:gap-10 md:px-4">
                  <span className="hidden font-mono text-xs tracking-[0.2em] text-grss-red sm:block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {member.photo ? (
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl md:h-24 md:w-24">
                      <Image
                        src={member.photo}
                        alt={member.name}
                        fill
                        className="object-cover grayscale transition duration-500 group-hover:grayscale-0"
                      />
                    </div>
                  ) : (
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-ieee-blue md:h-24 md:w-24">
                      <span className="font-display text-2xl text-white md:text-3xl">
                        {member.name
                          .split(" ")
                          .map((w) => w[0])
                          .slice(0, 2)
                          .join("")}
                      </span>
                    </div>
                  )}
                  <div className="flex-1">
                    <h3 className="font-display text-2xl text-ink md:text-3xl">
                      {member.name}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.25em] text-ieee-blue">
                      {member.role}
                    </p>
                    <p className="mt-1 text-sm text-body-gray">
                      {member.affiliation}
                    </p>
                  </div>
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-rule px-5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-ieee-blue transition hover:border-ieee-blue"
                    >
                      LinkedIn →
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Volunteer call: full-width navy panel */}
      <Section className="pt-0">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-ieee-dark px-8 py-16 md:px-16 md:py-24">
            <CornerTicks />
            <div className="relative grid items-end gap-10 lg:grid-cols-[1.6fr_1fr]">
              <div>
                <Kicker dark>Volunteers</Kicker>
                <h2 className="mt-6 font-display text-4xl text-white md:text-6xl">
                  Want to volunteer?
                </h2>
                <p className="mt-5 max-w-xl text-base text-white/75 md:text-lg">
                  The chapter is run by volunteers. If you&apos;d like to help
                  organize events, mentor students, or contribute your
                  expertise, we&apos;d love to hear from you.
                </p>
              </div>
              <div className="lg:justify-self-end">
                <Link
                  href="/contact"
                  className="inline-block rounded-full bg-accent-bright px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.15em] text-ieee-dark transition hover:brightness-110"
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
