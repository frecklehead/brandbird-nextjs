import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  tone?: "light" | "red" | "dark";
};

export default function GlassCard({ children, className = "", tone = "light" }: Props) {
  const toneClass =
    tone === "red" || tone === "dark"
      ? "bg-red text-white border border-red"
      : "bg-white text-ink border border-red/15";

  return (
    <div className={`rounded-4xl shadow-glass p-6 md:p-8 ${toneClass} ${className}`}>
      {children}
    </div>
  );
}
