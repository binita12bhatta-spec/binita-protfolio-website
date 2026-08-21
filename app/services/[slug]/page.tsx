import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { CTAButton } from "@/components/buttons";
import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/animations";
import { SectionHeading } from "@/components/section-heading";
import { getService, services } from "@/data/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  return {
    title: service ? `${service.title} - Binita Bhatta` : "Service - Binita Bhatta",
    description: service?.summary
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <PageHero eyebrow="Service" title={service.title} description={service.hero} />
      <section className="px-6 pb-16 md:px-10 md:pb-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="premium-border rounded-3xl p-8">
              <h2 className="font-display text-3xl font-semibold text-white">Overview</h2>
              <p className="mt-5 leading-8 text-slate-300">{service.description}</p>
              <div className="mt-8">
                <CTAButton href="/contact">Book a Consultation</CTAButton>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <div className="premium-border rounded-3xl p-8">
              <h2 className="font-display text-3xl font-semibold text-white">What’s Included</h2>
              <div className="mt-6 grid gap-4">
                {service.deliverables.map((item) => (
                  <div key={item} className="flex gap-3 rounded-2xl border border-slate-800 bg-slate-950/30 p-4 text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Benefits" title="Business outcomes this service supports." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((benefit) => (
              <Reveal key={benefit}>
                <div className="premium-border h-full rounded-3xl p-6">
                  <CheckCircle2 className="mb-4 h-6 w-6 text-cyan" />
                  <p className="leading-7 text-slate-300">{benefit}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Ideal For" title="Who this service helps most." />
            <div className="mt-8 grid gap-4">
              {service.idealFor.map((item) => (
                <div key={item} className="premium-border rounded-2xl p-5 text-slate-300">{item}</div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading align="left" eyebrow="Process" title="How the work is delivered." />
            <div className="mt-8 grid gap-4">
              {service.process.map((item, index) => (
                <div key={item} className="premium-border rounded-2xl p-5">
                  <span className="text-sm font-semibold text-cyan">Step {index + 1}</span>
                  <p className="mt-2 font-display text-xl font-semibold text-white">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto max-w-4xl">
          <SectionHeading eyebrow="FAQ" title="Common questions." />
          <div className="mt-10">
            <FAQAccordion faqs={service.faqs} />
          </div>
        </div>
      </section>
      <CTASection title={`Ready to explore ${service.title}?`} />
    </>
  );
}
