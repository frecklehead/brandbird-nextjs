"use client";

import { useState } from "react";
import BlogCard from "./BlogCard";
import { BlogPost } from "@/data/blogs";

const CATEGORIES = ["All", "Branding", "Website", "Marketing", "Automation", "Growth"] as const;

export default function BlogGrid({ posts }: { posts: BlogPost[] }) {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    active === "All" ? posts : posts.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              active === cat
                ? "bg-red text-cream"
                : "glass text-ink/70 hover:text-red"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
