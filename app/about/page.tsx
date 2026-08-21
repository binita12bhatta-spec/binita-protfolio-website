import type { Metadata } from "next";
import { CTAButton } from "@/components/buttons";
import { CTASection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/animations";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "About - Binita Bhatta",
  description: "Learn about Binita Bhatta, an AI Marketing Expert and Consultant based in Kathmandu, Nepal."
};

const skills = [
  "AI Marketing Strategy",
  "Marketing Automation",
  "Content Planning",
  "Prompt Strategy",
  "Funnel Optimization",
  "Campaign Planning",
  "Lead Generation",
  "Brand Messaging",
  "AI Tool Research",
  "Consulting"
];

const timeline = [
  { year: "01", title: "Strategy Foundation", text: "Clarifying goals, audiences, channels, and the growth gaps AI can support." },
  { year: "02", title: "Systems Thinking", text: "Designing workflows that make content, campaigns, and follow-up easier to manage." },
  { year: "03", title: "AI Enablement", text: "Helping teams adopt tools with practical standards, prompts, and repeatable use cases." },
  { year: "04", title: "Growth Optimization", text: "Improving campaigns through review cycles, insight gathering, and smarter execution." }
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="About Binita Bhatta"
        description="Binita Bhatta is an AI Marketing Expert & Consultant helping businesses use AI to improve marketing performance, efficiency, and growth."
      />

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            align="left"
            eyebrow="Introduction"
            title="Creativity, strategy, and technology working together."
            description="Binita works with brands, founders, and teams that want to modernize marketing without losing clarity or trust. Her consulting approach connects AI tools with business strategy, audience insight, content systems, and growth-focused execution."
          />
          <Reveal>
            <div className="premium-border rounded-3xl p-8">
              <p className="leading-8 text-slate-300">
                As an AI marketing consultant, Binita helps businesses move from scattered experiments to thoughtful systems. She is focused on practical marketing improvements: clearer messaging, faster content workflows, better lead follow-up, and smarter campaign planning.
              </p>
              <p className="mt-5 leading-8 text-slate-300">
                Her work blends strategic thinking with modern tools so businesses can make better decisions, communicate with more confidence, and build marketing operations that are easier to sustain.
              </p>
              <div className="mt-8">
                <CTAButton href="/contact">Book a Consultation</CTAButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Mission"
            title="AI should make marketing more useful, not more mechanical."
            description="The best marketing systems are still human-centered. AI should support smarter decisions, stronger ideas, faster production, and measurable business growth."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {["Strategy before tools", "Human voice matters", "Systems create growth"].map((item) => (
              <Reveal key={item}>
                <div className="premium-border rounded-3xl p-6">
                  <h3 className="font-display text-xl font-semibold text-white">{item}</h3>
                  <p className="mt-3 leading-7 text-slate-400">A practical philosophy that keeps innovation connected to trust, clarity, and real business outcomes.</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Expertise" title="Skills across strategy, systems, and execution." />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {skills.map((skill) => (
              <span key={skill} className="rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm text-slate-200">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Credibility" title="A consulting approach built around clarity and momentum." />
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {timeline.map((item) => (
              <Reveal key={item.title}>
                <div className="premium-border h-full rounded-3xl p-6">
                  <span className="font-display text-4xl font-semibold text-cyan/70">{item.year}</span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 leading-7 text-slate-400">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Want a smarter marketing direction?" description="Let’s explore where AI, strategy, and systems can create practical growth for your brand." />
    </>
  );
}
