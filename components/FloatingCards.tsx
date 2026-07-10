"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const CARDS = [
  { label: "Website Design", tone: "light", rotate: -6, x: "2%", y: "6%" },
  { label: "Brand Strategy", tone: "dark", rotate: 4, x: "62%", y: "0%" },
  { label: "Marketing Campaigns", tone: "red", rotate: -3, x: "8%", y: "56%" },
  { label: "Automation Systems", tone: "light", rotate: 6, x: "66%", y: "48%" },
  { label: "Growth Content", tone: "dark", rotate: -8, x: "36%", y: "72%" },
] as const;

export default function FloatingCards() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const cards = Array.from(wrap.querySelectorAll<HTMLElement>("[data-float-card]"));

    const ctx = gsap.context(() => {
      cards.forEach((card, i) => {
        gsap.to(card, {
          y: i % 2 === 0 ? -16 : 14,
          duration: 3.5 + i * 0.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.2,
        });
      });

      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      if (!isTouch) {
        const handleMove = (e: MouseEvent) => {
          const rect = wrap.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          cards.forEach((card, i) => {
            const depth = (i + 1) * 6;
            gsap.to(card, {
              x: px * depth,
              rotateY: px * 10,
              rotateX: -py * 10,
              duration: 0.6,
              ease: "power2.out",
              transformPerspective: 900,
            });
          });
        };
        wrap.addEventListener("mousemove", handleMove);
        return () => wrap.removeEventListener("mousemove", handleMove);
      }
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto h-[420px] w-full max-w-xl md:h-[520px]"
    >
      {CARDS.map((card) => (
        <div
          key={card.label}
          data-float-card
          className={`card-3d absolute w-40 rounded-3xl border px-5 py-6 text-sm font-medium shadow-glass-lg md:w-48 ${
            card.tone === "dark" || card.tone === "red"
              ? "border-red bg-red text-white"
              : "border-red/15 bg-white text-ink"
          }`}
          style={{
            left: card.x,
            top: card.y,
            transform: `rotate(${card.rotate}deg)`,
          }}
        >
          <span
            className={`mb-3 flex h-8 w-8 items-center justify-center rounded-full ${
              card.tone === "dark" || card.tone === "red"
                ? "bg-white text-red"
                : "bg-red text-white"
            }`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
          {card.label}
        </div>
      ))}
    </div>
  );
}
