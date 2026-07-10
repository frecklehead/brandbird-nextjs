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
    <section id="work" ref={ref} className="bg-white py-20 md:py-28">
      <div className="container-bb">
        <div className="data-reveal mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-4">Case Studies</p>
            <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-ink md:text-5xl">
              The proof is in
              <br />
              <em className="italic text-red">the flight path.</em>
            </h2>
          </div>
          <Link href="/projects" className="text-sm font-semibold text-red hover:underline">
            View all projects →
          </Link>
        </div>

        <div className="grid gap-px bg-red/15 md:grid-cols-2">
          {CASES.map((item, i) => (
            <article
              key={i}
              className={`data-reveal group bg-cream p-10 transition-colors duration-300 hover:bg-white md:p-12 ${
                item.large ? "md:col-span-2" : ""
              }`}
            >
              <span className="mb-6 block text-[10px] font-bold uppercase tracking-[0.12em] text-red">
                {item.tag}
              </span>
              <h3
                className={`font-display font-semibold leading-[1.2] tracking-[-0.01em] text-ink ${
                  item.large
                    ? "text-[clamp(1.5rem,3.5vw,3rem)]"
                    : "text-[clamp(1.25rem,2.2vw,2rem)]"
                }`}
              >
                {item.title}
              </h3>
              <div className={`flex flex-wrap gap-10 ${item.large ? "mt-9" : "mt-10"}`}>
                {item.metrics.map((m) => (
                  <div key={m.label}>
                    <span className="block font-display text-[clamp(1.75rem,3vw,2.75rem)] font-bold leading-none text-ink">
                      {m.value}
                    </span>
                    <p className="mt-1.5 text-[11px] text-muted">{m.label}</p>
                  </div>
                ))}
              </div>
              <Link
                href="/projects"
                className="mt-8 inline-flex items-center gap-2 border-b border-red/20 pb-1 text-xs font-bold uppercase tracking-[0.08em] text-red/50 transition-colors hover:border-red hover:text-red"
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
