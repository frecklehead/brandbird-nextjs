"use client";

import { ReactNode } from "react";
import { useGSAPReveal } from "@/hooks/useGSAPReveal";

type Props = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section";
  y?: number;
  stagger?: number;
};

export default function AnimatedSection({
  children,
  className = "",
  y,
  stagger,
}: Props) {
  const ref = useGSAPReveal<HTMLDivElement>({ y, stagger });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
