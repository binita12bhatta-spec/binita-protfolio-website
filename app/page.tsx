import Image from "next/image";
import { BarChart3, CheckCircle2, Compass, Sparkles, Target, Workflow } from "lucide-react";
import { CTAButton } from "@/components/buttons";
import { GlowBackground } from "@/components/glow-background";
import { Reveal } from "@/components/animations";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { BlogCard } from "@/components/blog-card";
import { CTASection } from "@/components/cta-section";
import { services } from "@/data/services";
import { blogPosts } from "@/data/blog";
import { testimonials } from "@/data/testimonials";

const badges = ["AI Strategy", "Marketing Automation", "Growth Consulting", "Content Systems"];
const values = [
  { icon: Sparkles, title: "Strategic AI-driven marketing", text: "AI is connected to business goals, not used as a random collection of tools." },
  { icon: Compass, title: "Human creativity with smart systems", text: "Automation supports better timing and consistency while keeping the message personal." },
  { icon: Target, title: "Personalized consulting", text: "Each roadmap is shaped around your market, resources, audience, and growth stage." },
  { icon: BarChart3, title: "Growth-focused execution", text: "The work points toward better leads, sharper campaigns, and measurable improvements." }
];
const process = ["Discovery", "Strategy", "Implementation Plan", "Optimization / Growth"];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden px-6 pb-20 pt-32 md:px-10 md:pb-28 md:pt-40">
        <GlowBackground />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div>
              <p className="mb-5 inline-flex rounded-full border border-[#d7c8bb] bg-white/70 px-4 py-2 text-sm font-semibold text-[#5b2f21] shadow-sm">
                AI-powered marketing systems for serious growth
              </p>
              <h1 className="text-balance font-display text-5xl font-semibold leading-tight text-white md:text-7xl">
                Transform your business with AI-powered marketing
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                I help businesses automate marketing, generate more leads, improve customer engagement, and scale faster using Artificial Intelligence.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <CTAButton href="/contact">Book a Consultation</CTAButton>
                <CTAButton href="/services" variant="secondary">View Services</CTAButton>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {badges.map((badge) => (
                  <span key={badge} className="rounded-full border border-[#d7c8bb] bg-white/70 px-4 py-2 text-sm text-slate-300 shadow-sm">
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="relative">
              <div className="premium-border relative overflow-hidden rounded-[2rem] p-4 shadow-violet">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-white to-[#e9d7cd]">
                  <Image
                    src="/binita-professional-photo.png"
                    alt="Binita Bhatta portrait"
                    fill
                    priority
                    className="object-cover object-[center_18%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#2b160f]/12 via-transparent to-cyan/10" />
                </div>
                <div className="absolute left-8 top-8 rounded-2xl border border-white/70 bg-white/82 p-4 shadow-xl shadow-[#5b2f21]/10 backdrop-blur-xl">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">AI Market Pulse</p>
                  <p className="mt-1 font-display text-2xl font-semibold text-white">Live growth signals</p>
                </div>
                <div className="absolute bottom-8 right-8 rounded-2xl border border-white/70 bg-white/86 p-4 shadow-xl shadow-[#5b2f21]/10 backdrop-blur-xl">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Profile Focus</p>
                  <p className="mt-1 text-sm font-semibold text-cyan">Strategy + Automation + Growth</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            align="left"
            eyebrow="What I Do"
            title="AI-powered marketing with strategy at the center."
            description="Binita helps businesses use AI to improve visibility, productivity, campaign planning, and lead generation while keeping the brand voice clear and human."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {["AI marketing strategy", "Automation workflows", "Content systems", "Growth consulting"].map((item) => (
              <Reveal key={item}>
                <div className="premium-border rounded-3xl p-5">
                  <CheckCircle2 className="mb-4 h-6 w-6 text-cyan" />
                  <h3 className="font-display text-lg font-semibold text-white">{item}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Featured Services" title="Consulting services for intelligent growth." description="From strategy to systems, each service is designed to help your marketing become clearer, faster, and more effective." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Why Work With Me" title="Premium consulting for brands that want more than tools." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <Reveal key={value.title}>
                <div className="premium-border h-full rounded-3xl p-6">
                  <value.icon className="mb-5 h-7 w-7 text-cyan" />
                  <h3 className="font-display text-lg font-semibold text-white">{value.title}</h3>
                  <p className="mt-3 leading-7 text-slate-400">{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Process" title="A clear path from clarity to growth." />
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {process.map((step, index) => (
              <Reveal key={step} delay={index * 0.05}>
                <div className="premium-border h-full rounded-3xl p-6">
                  <span className="font-display text-4xl font-semibold text-cyan/70">0{index + 1}</span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-white">{step}</h3>
                  <p className="mt-3 leading-7 text-slate-400">A focused stage designed to move from insight to practical action without unnecessary complexity.</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Social Proof" title="Trusted direction for smarter marketing decisions." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Reveal key={testimonial.name}>
                <figure className="premium-border h-full rounded-3xl p-6">
                  <div className="mb-5 text-cyan">★★★★★</div>
                  <blockquote className="leading-8 text-slate-300">“{testimonial.quote}”</blockquote>
                  <figcaption className="mt-6">
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-slate-400">{testimonial.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Insights" title="Latest thinking on AI, marketing, and growth." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {blogPosts.slice(0, 3).map((post) => <BlogCard key={post.slug} post={post} />)}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
