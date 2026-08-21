"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { BlogCard } from "./blog-card";
import { blogPosts, categories } from "@/data/blog";

export function BlogIndex() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const posts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      const text = `${post.title} ${post.excerpt} ${post.category}`.toLowerCase();
      const matchesQuery = text.includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div>
      <div className="mx-auto mb-10 grid max-w-7xl gap-4 md:grid-cols-[1fr_auto]">
        <label className="relative">
          <span className="sr-only">Search articles</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search AI marketing insights"
            className="h-13 w-full rounded-full border border-slate-700 bg-slate-950/50 py-4 pl-12 pr-5 text-slate-100 outline-none transition focus:border-cyan"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                category === item
                  ? "border-cyan bg-cyan/15 text-cyan"
                  : "border-slate-700 bg-slate-950/40 text-slate-300 hover:border-cyan/60"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => <BlogCard key={post.slug} post={post} />)}
      </div>
      {posts.length === 0 ? (
        <div className="mx-auto max-w-7xl rounded-3xl border border-slate-800 bg-slate-900/50 p-8 text-center text-slate-300">
          No articles match that search yet.
        </div>
      ) : null}
    </div>
  );
}
