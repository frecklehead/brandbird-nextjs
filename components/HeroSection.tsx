"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import WhatsAppButton from "./WhatsAppButton";

export default function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const words = root.querySelectorAll("[data-hero-word]");
      gsap.set(words, { opacity: 0, y: 70 });
      gsap.set(
        ["[data-hero-eyebrow]", "[data-hero-tagline]", "[data-hero-actions]", "[data-hero-trust]"],
        { opacity: 0, y: 20 }
      );

      gsap.to(words, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        stagger: 0.09,
        ease: "expo.out",
        delay: 0.35,
      });
      gsap.to("[data-hero-eyebrow]", { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: "power3.out" });
      gsap.to("[data-hero-tagline]", { opacity: 1, y: 0, duration: 0.7, delay: 1.0, ease: "power2.out" });
      gsap.to("[data-hero-actions]", { opacity: 1, y: 0, duration: 0.8, delay: 1.2, ease: "power3.out" });
      gsap.to("[data-hero-trust]", { opacity: 1, y: 0, duration: 0.6, delay: 1.5, ease: "power2.out" });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-white pb-20 pt-32 md:pb-28 md:pt-40"
      aria-label="Brand Bird hero"
    >
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/pexels-jan-van-der-wolf-11680885-35640031.jpg"
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>
      {/* Flat white wash for readable text — no gradient */}
      <div aria-hidden className="absolute inset-0 bg-white/75" />

      <div className="container-bb relative z-10 mx-auto flex flex-col items-center text-center">
        <p
          data-hero-eyebrow
          className="mb-5 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted"
        >
          <span className="hidden h-px w-9 bg-red sm:block" />
          Digital Marketing Agency · Est. 2019
          <span className="hidden h-px w-9 bg-red sm:block" />
        </p>

        <h1 className="font-display text-[clamp(3.25rem,7.5vw,7rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-ink">
          <span className="block overflow-hidden">
            <span data-hero-word className="inline-block">Your</span>
            &nbsp;
            <span data-hero-word className="inline-block">Brand</span>
          </span>
          <span className="block overflow-hidden">
            <span data-hero-word className="inline-block">Deserves</span>
            &nbsp;
            <span data-hero-word className="inline-block italic text-red">Wings.</span>
          </span>
        </h1>

        <p
          data-hero-tagline
          className="mt-6 text-[clamp(0.8rem,1.4vw,1.125rem)] font-light uppercase tracking-[0.32em] text-muted"
        >
          <strong className="font-semibold tracking-[0.18em] text-ink">Nest.</strong>
          &nbsp;&nbsp;
          <strong className="font-semibold tracking-[0.18em] text-ink">Hatch.</strong>
          &nbsp;&nbsp;
          <strong className="font-semibold tracking-[0.18em] text-ink">Fly.</strong>
        </p>

        <div data-hero-actions className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded bg-red px-9 py-4 text-sm font-bold tracking-wide text-white transition-transform duration-200 hover:-translate-y-0.5"
          >
            Schedule Free Consultation
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
              <path
                d="M2 7h10M8 3l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded border border-red bg-white px-9 py-4 text-sm font-medium text-ink transition-colors hover:bg-red hover:text-white"
          >
            View Our Work
          </Link>
          <WhatsAppButton className="!rounded px-6 py-3.5" />
        </div>

        <div
          data-hero-trust
          className="mt-16 flex flex-wrap items-center justify-center gap-8 md:gap-10"
        >
          {[
            { score: "4.9", label: "Trustpilot" },
            { score: "4.9", label: "Google" },
            { score: "5.0", label: "Clutch" },
          ].map((item, i) => (
            <div key={item.label} className="flex items-center gap-8 md:gap-10">
              {i > 0 && <span className="hidden h-10 w-px bg-red sm:block" aria-hidden />}
              <div className="flex flex-col items-center gap-1 text-[11px] uppercase tracking-[0.08em] text-muted">
                <span className="font-display text-[22px] font-bold text-ink">{item.score}</span>
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
