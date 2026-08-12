import type { Metadata } from "next";
import Image from "next/image";
import { Kicker, PageHero, Section, SectionHeading } from "@/components/Section";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Membership",
  description:
    "Why and how to join IEEE GRSS and connect with its student community in Rwanda.",
};

const benefits = [
  {
    title: "Publications & research",
    description:
      "IEEE Transactions on Geoscience and Remote Sensing, IEEE Geoscience and Remote Sensing Magazine, JSTARS, and discounted access to IEEE Xplore.",
  },
  {
    title: "Conferences & training",
    description:
      "Member rates for IGARSS, the flagship GRSS conference, plus free webinars, summer schools, and training resources.",
  },
  {
    title: "Local community",
    description:
      "Student-led activities in Rwanda: technical talks, workshops, and networking with industry and academia.",
  },
  {
    title: "Career development",
    description:
      "Mentorship, GRSS grants and awards, volunteer leadership, and a global professional network.",
  },
];

const steps = [
  {
    step: "01",
    title: "Join IEEE",
    description:
      "Create an IEEE account and choose a membership grade. Student rates are heavily discounted, with reduced pricing for members in Rwanda.",
  },
  {
    step: "02",
    title: "Add GRSS",
    description:
      "During signup or from your IEEE account, add the Geoscience and Remote Sensing Society to your membership.",
  },
  {
    step: "03",
    title: "Connect locally",
    description:
      "Connect with IEEE GRSS Rwanda through a participating IEEE Student Branch, then reach out and join an activity.",
  },
];

export default function MembershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Membership"
        title="Join the network"
        subtitle="A global community of remote sensing professionals, and its home in Rwanda."
      />

      {/* Benefits: bento — first tile navy and double-wide */}
      <Section>
        <SectionHeading
          eyebrow="Why join"
          title="Membership benefits"
          subtitle="IEEE GRSS membership is an investment in your technical career."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <Reveal
              key={b.title}
              delay={i * 80}
              className={i === 0 ? "sm:col-span-2" : ""}
            >
              <div
                className={`group flex h-full flex-col justify-between rounded-2xl p-8 transition duration-300 md:p-10 ${
                  i === 0
                    ? "min-h-64 bg-ieee-dark text-white"
                    : "border border-rule bg-surface hover:border-accent-bright"
                }`}
              >
                <span
                  className={`font-mono text-xs tracking-[0.2em] ${
                    i === 0 ? "text-accent-bright" : "text-grss-red"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="mt-10">
                  <h3
                    className={`font-display leading-tight ${
                      i === 0
                        ? "text-3xl md:text-4xl"
                        : "text-xl text-ink md:text-2xl"
                    }`}
                  >
                    {b.title}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      i === 0 ? "max-w-lg text-white/75" : "text-body-gray"
                    }`}
                  >
                    {b.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Steps: horizontal stepper over a connecting rule */}
      <div className="border-y border-rule bg-surface py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="How to join" title="Three simple steps" />
          <div className="relative grid gap-12 md:grid-cols-3 md:gap-10">
            {/* connecting line, desktop only */}
            <span
              className="absolute left-0 right-0 top-7 hidden h-px bg-rule md:block"
              aria-hidden
            />
            {steps.map((s, i) => (
              <Reveal key={s.step} delay={i * 100}>
                <div className="relative">
                  <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-full border border-ieee-blue bg-white font-mono text-sm font-bold text-ieee-blue">
                    {s.step}
                  </span>
                  <h3 className="mt-6 font-display text-2xl text-ink md:text-3xl">
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-body-gray">
                    {s.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 flex flex-wrap gap-4">
            <a
              href="https://www.ieee.org/membership/join"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-accent px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.15em] text-white transition hover:brightness-110"
            >
              Join IEEE →
            </a>
            <a
              href="https://www.grss-ieee.org/membership/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-ink/30 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.15em] text-ink transition hover:border-ink"
            >
              IEEE GRSS membership
            </a>
          </div>
        </div>
      </div>

      {/* Students: split image panel */}
      <Section>
        <Reveal>
          <div className="grid overflow-hidden rounded-3xl bg-ieee-dark text-white md:grid-cols-2">
            <div className="relative min-h-64 md:min-h-full">
              <Image
                src="/images/students.jpg"
                alt="Students working together at a computer"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ieee-dark/40" />
            </div>
            <div className="p-8 md:p-14">
              <Kicker dark>Students</Kicker>
              <h3 className="mt-6 font-display text-3xl leading-tight md:text-4xl">
                Students: ask about student membership
              </h3>
              <p className="mt-5 text-sm leading-relaxed text-white/75 md:text-base">
                IEEE student membership is significantly discounted, and GRSS
                offers additional student resources, competitions like the
                GRSS data fusion contest, and travel grants. If you&apos;re at
                a Rwandan university, get in touch. We can help you and your
                student branch get started.
              </p>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
