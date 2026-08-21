import type { Metadata } from "next";
import { CTASection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services - Binita Bhatta",
  description: "AI marketing services including strategy, automation, content workflows, lead generation, AI tools setup, and brand growth consulting."
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="AI Marketing Services"
        description="Binita helps businesses improve their marketing with AI-driven strategy, automation, planning, and consulting that connects modern tools to real growth."
      />
      <section className="px-6 pb-16 md:px-10 md:pb-24">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
        </div>
      </section>
      <CTASection />
    </>
  );
}
