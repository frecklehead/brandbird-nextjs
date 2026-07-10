"use client";

import { useEffect, useRef, RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Options = {
  y?: number;
  duration?: number;
  stagger?: number;
  start?: string;
};

/**
 * Applies a staggered scroll reveal to the direct children of the returned ref.
 */
export function useGSAPReveal<T extends HTMLElement>(
  options: Options = {}
): RefObject<T> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = Array.from(el.children);
    const ctx = gsap.context(() => {
      gsap.set(targets, { opacity: 0, y: options.y ?? 40 });
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: options.duration ?? 0.9,
        stagger: options.stagger ?? 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: options.start ?? "top 82%",
        },
      });
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}
