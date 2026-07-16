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
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all border ${
              active === cat
                ? "bg-red text-white border-red shadow-sm"
                : "bg-white text-black border-[#E5E5E5] hover:border-red hover:text-red hover:shadow-sm"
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
