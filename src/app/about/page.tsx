import type { Metadata } from "next";
import Image from "next/image";
import { Kicker, PageHero, Section } from "@/components/Section";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "About the IEEE Geoscience and Remote Sensing Society Rwanda Chapter: our mission, structure, and technical scope.",
};

const topics = [
  "Synthetic Aperture Radar (SAR)",
  "Hyperspectral & Multispectral Imaging",
  "AI & Machine Learning for EO",
  "Land Cover & Agriculture Mapping",
  "Disaster & Climate Monitoring",
  "Lidar & Photogrammetry",
  "GNSS & Positioning",
  "UAV & Drone Remote Sensing",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Who we are"
        subtitle="The first chapter under the newly established IEEE Rwanda Subsection, advancing communications engineering from Kigali."
      />

      {/* Mission: sticky left rail, flowing prose right */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-24">
          <div>
            <div className="lg:sticky lg:top-36">
              <Kicker>Mission</Kicker>
              <h2 className="mt-6 font-display text-4xl text-ink md:text-5xl">
                What drives us
              </h2>
            </div>
          </div>
          <div className="space-y-6 text-base leading-relaxed text-body-gray md:text-lg">
            <p>
              The IEEE GRSS Rwanda Chapter promotes the advancement of remote
              sensing, earth observation, and geospatial science and
              technology in Rwanda. We serve members through technical
              activities, professional development, and community outreach,
              and we connect Rwandan engineers, researchers, and students to
              GRSS&apos;s global network of remote sensing professionals.
            </p>
            <p>
              The chapter is being formed under the newly established{" "}
              <strong className="text-ink">IEEE Rwanda Subsection</strong>,
              joining the Subsection&apos;s growing family of society chapters
              and building on Rwanda&apos;s momentum in geospatial technology,
              from national land-use mapping to drone operations and space
              policy.
            </p>
            <p>
              As Rwanda pursues its vision of becoming a regional ICT hub, the
              chapter works to ensure local talent has access to world-class
              technical knowledge, mentorship, and opportunities in remote
              sensing and earth observation.
            </p>
          </div>
        </div>

        {/* Structure: same rail layout, mirrored content */}
        <div className="mt-20 grid gap-10 border-t border-rule pt-20 lg:grid-cols-[1fr_1.7fr] lg:gap-24">
          <div>
            <div className="lg:sticky lg:top-36">
              <Kicker>Structure</Kicker>
              <h2 className="mt-6 font-display text-4xl text-ink md:text-5xl">
                Part of IEEE
              </h2>
            </div>
          </div>
          <div>
            <p className="text-base leading-relaxed text-body-gray md:text-lg">
              The chapter operates under the IEEE Rwanda Subsection, the first
              IEEE geographic unit in Rwanda, launched in Kigali in July 2026
              within{" "}
              <a
                href="https://www.ieeer8.org"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ieee-blue hover:underline"
              >
                IEEE Region 8
              </a>
              . It is affiliated with the{" "}
              <a
                href="https://www.grss-ieee.org"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ieee-blue hover:underline"
              >
                IEEE Geoscience &amp; Remote Sensing Society
              </a>
              , the IEEE society dedicated to geoscience and remote sensing,
              with roots going back to 1962.
            </p>
            <ul className="mt-10">
              {[
                "Technical seminars, workshops, and distinguished lecturer talks",
                "Support for student branches and young professionals",
                "Collaboration with industry, academia, and government",
                "Access to GRSS publications, conferences, and training",
                "International partnerships through the joint chapter, including joint sessions with chapters worldwide",
              ].map((item, i) => (
                <li
                  key={item}
                  className="flex items-baseline gap-6 border-t border-rule py-5 text-body-gray last:border-b"
                >
                  <span className="font-mono text-xs tracking-[0.2em] text-grss-red">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Kigali: editorial full-width figure with caption bar */}
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <figure>
            <div className="overflow-hidden rounded-3xl">
              <Image
                src="/images/kigali.jpg"
                alt="Kigali city skyline at sunset"
                width={1600}
                height={900}
                className="h-80 w-full object-cover md:h-[32rem]"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 border-b border-rule py-4 font-mono text-[10px] uppercase tracking-[0.25em] text-body-gray">
              <span className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 bg-grss-red" aria-hidden />
                Kigali · Home of the chapter
              </span>
              <span className="hidden sm:block">1.9441° S / 30.0619° E</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>

      {/* Technical scope: bento grid with a large lead tile */}
      <Section>
        <Reveal>
          <Kicker>Focus areas</Kicker>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-4xl text-ink md:text-6xl">
              Technical scope
            </h2>
            <p className="max-w-sm text-base leading-relaxed text-body-gray">
              Our activities span the breadth of modern communications
              technology.
            </p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic, i) => (
            <Reveal
              key={topic}
              delay={i * 60}
              className={i === 0 ? "sm:col-span-2 sm:row-span-2" : ""}
            >
              <div
                className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-7 transition duration-300 ${
                  i === 0
                    ? "min-h-64 bg-ieee-dark text-white"
                    : "min-h-40 border border-rule bg-surface hover:border-accent-bright"
                }`}
              >
                <span
                  className={`font-mono text-xs tracking-[0.2em] ${
                    i === 0 ? "text-accent-bright" : "text-grss-red"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p
                  className={`mt-8 font-display leading-tight ${
                    i === 0
                      ? "text-3xl md:text-4xl"
                      : "text-lg text-ink md:text-xl"
                  }`}
                >
                  {topic}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
