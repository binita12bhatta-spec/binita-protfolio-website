import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/blog-card";
import { CTASection } from "@/components/cta-section";
import { getPost, blogPosts } from "@/data/blog";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return {
    title: post ? `${post.title} - Binita Bhatta` : "Blog Post - Binita Bhatta",
    description: post?.excerpt
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <>
      <article className="px-6 pb-16 pt-32 md:px-10 md:pt-40">
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex flex-wrap justify-center gap-3 text-sm text-slate-400">
            <span className="rounded-full bg-cyan/10 px-3 py-1 text-cyan">{post.category}</span>
            <span>{post.date}</span>
            <span>{post.readingTime}</span>
            <span>By Binita Bhatta</span>
          </div>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-white md:text-6xl">{post.title}</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">{post.excerpt}</p>
        </div>
        <div className="relative mx-auto mt-12 aspect-[16/8] max-w-6xl overflow-hidden rounded-[2rem] border border-slate-800">
          <Image src={post.coverImage} alt="" fill priority sizes="100vw" className="object-cover opacity-85" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
        </div>
        <div className="prose prose-invert prose-lg mx-auto mt-12 max-w-3xl prose-p:leading-8 prose-p:text-slate-300">
          {post.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-semibold text-white md:text-4xl">Related Posts</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((item) => <BlogCard key={item.slug} post={item} />)}
          </div>
        </div>
      </section>
      <CTASection title="Ready to turn insight into action?" />
    </>
  );
}
