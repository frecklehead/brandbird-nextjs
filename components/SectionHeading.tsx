type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: Props) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="mb-4 text-sm font-bold uppercase tracking-widest text-red">{eyebrow}</p>}
      <h2 className="section-heading text-black text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-body text-balance">
          {description}
        </p>
      )}
    </div>
  );
}
