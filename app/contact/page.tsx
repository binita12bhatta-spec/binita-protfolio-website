import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/animations";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact - Binita Bhatta",
  description: "Book a consultation with Binita Bhatta for AI marketing strategy, automation, content systems, and brand growth consulting."
};

const contactCards = [
  { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Phone, label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone.replaceAll(" ", "")}` },
  { icon: MapPin, label: "Location", value: siteConfig.location }
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s Work Together"
        description="Reach out for AI marketing consulting, strategy sessions, collaborations, and growth systems designed for modern brands."
      />
      <section className="px-6 pb-20 md:px-10 md:pb-28">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <ContactForm />
          </Reveal>
          <div className="grid gap-5">
            {contactCards.map((card) => (
              <Reveal key={card.label}>
                <div className="premium-border rounded-3xl p-6">
                  <card.icon className="mb-5 h-7 w-7 text-cyan" />
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">{card.label}</p>
                  {card.href ? (
                    <a href={card.href} className="mt-2 block font-display text-xl font-semibold text-white hover:text-cyan">
                      {card.value}
                    </a>
                  ) : (
                    <p className="mt-2 font-display text-xl font-semibold text-white">{card.value}</p>
                  )}
                </div>
              </Reveal>
            ))}
            <Reveal>
              <div className="rounded-3xl border border-cyan/20 bg-cyan/10 p-6">
                <h2 className="font-display text-2xl font-semibold text-white">Consultation Focus</h2>
                <p className="mt-3 leading-8 text-slate-300">
                  Share what you are trying to grow, improve, or simplify. Binita can help you identify the right AI marketing opportunities and the next practical steps.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
