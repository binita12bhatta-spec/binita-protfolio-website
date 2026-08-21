import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/data/blog";
import { HoverLift } from "./animations";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <HoverLift>
      <article className="premium-border h-full overflow-hidden rounded-3xl transition hover:border-cyan/40 hover:shadow-glow">
        <div className="relative aspect-[16/10]">
          <Image src={post.coverImage} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
        </div>
        <div className="p-6">
          <div className="flex flex-wrap gap-3 text-xs font-medium text-slate-400">
            <span className="rounded-full bg-cyan/10 px-3 py-1 text-cyan">{post.category}</span>
            <span>{post.date}</span>
            <span>{post.readingTime}</span>
          </div>
          <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-white">{post.title}</h3>
          <p className="mt-3 leading-7 text-slate-400">{post.excerpt}</p>
          <Link href={`/blog/${post.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan hover:text-white">
            Read Article <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </article>
    </HoverLift>
  );
}
