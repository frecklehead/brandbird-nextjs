"use client";

import { useEffect, useRef, RefObject } from "react";
import gsap from "gsap";

type Options = {
  max?: number;
  scale?: number;
};

/**
 * Tilts an element in 3D based on mouse position, and springs back on leave.
 * Automatically disabled on touch devices for performance.
 */
export function use3DCard<T extends HTMLElement>(
  options: Options = {}
): RefObject<T> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const max = options.max ?? 10;
    const scale = options.scale ?? 1.02;

    function handleMove(e: MouseEvent) {
      const rect = el!.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * max * 2;
      const rotateX = (0.5 - py) * max * 2;

      gsap.to(el, {
        rotateX,
        rotateY,
        scale,
        duration: 0.5,
        ease: "power2.out",
        transformPerspective: 800,
      });
    }

    function handleLeave() {
      gsap.to(el, {
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        duration: 0.7,
        ease: "elastic.out(1, 0.6)",
      });
    }

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [options.max, options.scale]);

  return ref;
}
