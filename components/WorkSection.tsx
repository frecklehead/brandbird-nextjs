"use client";

import Link from "next/link";
import { useGSAPReveal } from "@/hooks/useGSAPReveal";

const CASES = [
  {
    tag: "B2B Lead Generation · WoM Holdings",
    title: (
      <>
        $82 in ad spend.
        <br />
        $9,400 in revenue.
      </>
    ),
    metrics: [
      { value: "92.46×", label: "ROAS" },
      { value: "$82", label: "Ad Spend" },
    ],
    large: false,
  },
  {
    tag: "Restaurant Marketing · Oldtown Food",
    title: (
      <>
        Rs. 1.65L spent.
        <br />
        Rs. 52L monthly revenue.
      </>
    ),
    metrics: [
      { value: "1112%", label: "ROI" },
      { value: "2,579", label: "Conversations" },
    ],
    large: false,
  },
  {
    tag: "Healthcare Marketing · Medanta Hospital",
    title: (
      <>
        Trust-first marketing that generated{" "}
        <em className="italic text-red">NPR 1.1–4.1 Crore</em> in revenue.
      </>
    ),
    metrics: [
      { value: "15,710", label: "Conversations" },
      { value: "1,100+", label: "Conversions" },
      { value: "NPR 4Cr+", label: "Peak Revenue" },
    ],
    large: true,
  },
];

export default function WorkSection() {
  const ref = useGSAPReveal();

  return (
    <section id="work" ref={ref} className="section-padding bg-white">
      <div className="container-bb">
        <div className="data-reveal mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-red">Case Studies</p>
            <h2 className="section-heading text-black">
              The proof is in
              <br />
              <em className="italic text-red">the flight path.</em>
            </h2>
          </div>
          <Link href="/projects" className="text-sm font-semibold text-red hover:underline">
            View all projects →
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {CASES.map((item, i) => (
            <article
              key={i}
              className={`card-base data-reveal flex flex-col ${item.large ? "md:col-span-2" : ""}`}
            >
              <span className="mb-6 block text-xs font-bold uppercase tracking-wider text-red">
                {item.tag}
              </span>
              <h3
                className={`font-semibold leading-tight text-black ${item.large
                    ? "text-3xl md:text-5xl"
                    : "text-2xl md:text-3xl"
                  }`}
              >
                {item.title}
              </h3>
              <div className={`flex flex-wrap gap-10 mt-auto pt-10`}>
                {item.metrics.map((m) => (
                  <div key={m.label}>
                    <span className="block text-3xl md:text-4xl font-bold leading-none text-black">
                      {m.value}
                    </span>
                    <p className="mt-2 text-sm font-medium text-muted">{m.label}</p>
                  </div>
                ))}
              </div>
              <Link
                href="/projects"
                className="mt-10 inline-flex items-center gap-2 border-b border-[#E5E5E5] pb-2 text-sm font-bold uppercase tracking-wider text-red hover:border-red transition-colors w-max"
              >
                Read Case Study →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
