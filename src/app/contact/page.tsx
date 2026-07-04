import type { Metadata } from "next";
import { Kicker, PageHero, Section } from "@/components/Section";
import Reveal from "@/components/Reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the IEEE GRSS Rwanda Chapter.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        subtitle="Questions about membership, events, or partnerships? We'd love to hear from you."
      />

      {/* Giant email: the page's centerpiece */}
      <Section>
        <Reveal>
          <Kicker>Reach out</Kicker>
          <a
            href={`mailto:${site.email}`}
            className="mt-8 block break-all font-display text-3xl text-ink underline decoration-accent-bright decoration-4 underline-offset-8 transition-colors hover:text-ieee-blue sm:text-5xl lg:text-7xl"
          >
            {site.email}
          </a>
        </Reveal>

        {/* Detail rows */}
        <div className="mt-16 grid gap-x-16 border-t border-rule sm:grid-cols-2">
          <Reveal>
            <div className="border-b border-rule py-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-body-gray">
                Location
              </p>
              <p className="mt-3 font-display text-2xl text-ink">
                {site.host}
              </p>
              <p className="mt-1 text-body-gray">{site.city}</p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="border-b border-rule py-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-body-gray">
                Online
              </p>
              <a
                href="https://www.grss-ieee.org"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-display text-2xl text-ink transition-colors hover:text-ieee-blue"
              >
                IEEE GRSS — grss-ieee.org →
              </a>
              <p className="mt-1 text-sm text-body-gray">
                For IEEE membership account issues, contact IEEE directly via{" "}
                <a
                  href="https://www.ieee.org/about/contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ieee-blue hover:underline"
                >
                  ieee.org
                </a>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Partnerships: split band on surface */}
      <Section className="border-t border-rule bg-surface">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-24">
          <div>
            <div className="lg:sticky lg:top-36">
              <Kicker>Partnerships</Kicker>
              <h2 className="mt-6 font-display text-4xl text-ink md:text-5xl">
                Work with the chapter
              </h2>
            </div>
          </div>
          <div>
            <p className="text-base leading-relaxed text-body-gray md:text-lg">
              We partner with universities, telecom operators, regulators, and
              tech companies on events, training, and outreach. If your
              organization would like to host a talk, sponsor a workshop, or
              collaborate on a program, email us. We typically respond within
              a few days.
            </p>
            <Reveal className="mt-10">
              <div className="rounded-2xl border border-rule bg-white p-8 md:p-10">
                <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-body-gray">
                  <span className="h-1.5 w-1.5 bg-grss-red" aria-hidden />
                  Speaking opportunities
                </p>
                <p className="mt-4 text-sm leading-relaxed text-body-gray md:text-base">
                  Are you a researcher or practitioner in communications who
                  wants to present to the community? We welcome proposals for
                  technical talks and tutorials.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
