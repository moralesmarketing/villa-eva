import Image from "next/image";

export default function PageHero({
  image,
  eyebrow,
  title,
  alt,
  objectPosition = "center",
}: {
  image: string;
  eyebrow: string;
  title: string;
  alt: string;
  objectPosition?: "center" | "bottom" | "top";
}) {
  return (
    <section className="relative h-[55vh] min-h-[380px] w-full overflow-hidden">
      <Image
        src={image}
        alt={alt}
        fill
        priority
        className={`object-cover ${objectPosition === "bottom" ? "object-bottom" : objectPosition === "top" ? "object-top" : ""}`}
      />
      <div className="absolute inset-0 bg-ink/45" />
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 md:px-10 flex flex-col justify-end pb-16">
        <p className="eyebrow text-cream/80 mb-4">{eyebrow}</p>
        <h1 className="font-display text-cream text-4xl md:text-6xl leading-[1.1] max-w-2xl">
          {title}
        </h1>
      </div>
    </section>
  );
}
