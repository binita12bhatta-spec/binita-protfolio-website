import { CTAButton } from "./buttons";
import { Reveal } from "./animations";

export function CTASection({
  title = "Ready to grow with AI-powered marketing?",
  description = "Let’s shape a smarter marketing system for your brand: strategic, human-centered, and built for measurable growth."
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="px-6 py-16 md:px-10">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-cyan/20 bg-gradient-to-br from-violet/22 via-slate-900 to-cyan/14 p-8 shadow-glow md:p-12">
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-cyan/20 blur-3xl" aria-hidden="true" />
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-semibold text-white md:text-5xl">{title}</h2>
              <p className="mt-4 text-lg leading-8 text-slate-300">{description}</p>
            </div>
            <CTAButton href="/contact">Book a Consultation</CTAButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
