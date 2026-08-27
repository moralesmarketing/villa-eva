export default function SectionHeading({
  eyebrow,
  title,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      {eyebrow && (
        <p
          className={`eyebrow mb-4 ${light ? "text-cream/70" : "text-terracotta"}`}
        >
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-4xl md:text-5xl leading-[1.1] whitespace-pre-line">
        {title}
      </h2>
    </div>
  );
}
