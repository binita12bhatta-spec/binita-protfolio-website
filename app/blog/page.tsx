import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlogIndex } from "@/components/blog-index";
import { CTASection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog - Binita Bhatta",
  description: "Insights on AI marketing strategy, automation, content systems, ethical AI, productivity, and business growth."
};

export default function BlogPage() {
  const featured = blogPosts[0];

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="AI Marketing Insights"
        description="Practical ideas on AI strategy, marketing automation, content systems, responsible growth, and modern consulting."
      />
      <section className="px-6 pb-12 md:px-10">
        <article className="premium-border mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative min-h-80">
            <Image src={featured.coverImage} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/80 to-transparent" />
          </div>
          <div className="p-8 md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan">Featured Article</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-white">{featured.title}</h2>
            <p className="mt-4 leading-8 text-slate-300">{featured.excerpt}</p>
            <Link href={`/blog/${featured.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan hover:text-white">
              Read Article <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </article>
      </section>
      <section className="px-6 py-12 md:px-10">
        <BlogIndex />
      </section>
      <CTASection title="Need an AI marketing perspective for your brand?" />
    </>
  );
}
