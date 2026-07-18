const ITEMS = [
  "Intelligent Systems",
  "AI Products",
  "Enterprise Automation",
  "Machine Learning",
  "Data Intelligence",
  "Cloud Engineering",
  "Computer Vision",
  "Generative AI",
  "Predictive Analytics"
];

export default function MarqueeStrip() {
  const loop = [...ITEMS, ...ITEMS];

  return (
    <div className="relative z-20 overflow-hidden bg-[#FAFAFA] border-y border-[#E5E5E5] py-3.5 shadow-sm" aria-hidden>
      <div className="flex w-max animate-marquee">
        {loop.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex items-center gap-6 px-8 text-[11px] font-bold uppercase tracking-[0.15em] text-muted"
          >
            <span className="text-red text-[14px]">✦</span>
            <span className="mt-px">{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
