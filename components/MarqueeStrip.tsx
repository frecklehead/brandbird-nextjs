const ITEMS = [
  "Website Development",
  "Digital Marketing",
  "SEO Optimization",
  "Meta Ads",
  "Business Consultation",
  "Brand Strategy",
  "Content Creation",
  "Podcast Studio",
];

export default function MarqueeStrip() {
  const loop = [...ITEMS, ...ITEMS];

  return (
    <div className="relative z-20 overflow-hidden bg-white border-y border-[#E5E5E5] py-4" aria-hidden>
      <div className="flex w-max animate-marquee">
        {loop.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex items-center gap-5 px-9 text-xs font-bold uppercase tracking-[0.1em] text-black"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
