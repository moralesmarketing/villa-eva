import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { familyLine } from "@/lib/site-data";

export const metadata = { title: "Our Story — Villa Eva" };

export default function OurStoryPage() {
  return (
    <>
      <PageHero
        image="/images/courtyard-arches-orange-tree.jpg"
        eyebrow="Our Story"
        alt="A handmade Mediterranean courtyard at Villa Eva"
        title="Love, art, and more than a lifetime of imagination."
      />

      <section className="bg-cream">
        <div className="max-w-3xl mx-auto px-6 md:px-10 py-24 md:py-32">
          <p className="eyebrow text-terracotta mb-6">How it began</p>
          <h2 className="font-display text-3xl md:text-4xl leading-[1.15]">
            This was Eva&rsquo;s childhood home.
          </h2>
          <p className="mt-8 text-lg text-ink-soft leading-relaxed">
            Long before it was a hotel, this was simply the Balestrieri
            family house — a plot of land in the quieter, wilder part of
            Anacapri, away from the center and the crowds. Eva grew up here.
          </p>
          <p className="mt-6 text-lg text-ink-soft leading-relaxed">
            Then she met Vincenzo Parlato — an eccentric, self-taught artist
            with an imagination that never seemed to run out. He had no
            architecture degree and no formal training. What he had was
            time, patience, and a house that needed one.
          </p>
        </div>
      </section>

      <section className="bg-sand">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <Image
              src="/images/artisan-mosaic-hands.jpg"
              alt="Hands laying mosaic tile by hand"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="eyebrow text-terracotta mb-6">Built by hand</p>
            <h2 className="font-display text-3xl md:text-4xl leading-[1.15]">
              Domes, arches, gardens, rooms, and hidden corners.
            </h2>
            <p className="mt-8 text-lg text-ink-soft leading-relaxed">
              Over the decades, Vincenzo transformed the house piece by
              piece, with his own hands — mixing Mediterranean, Catalan,
              Moorish, Liberty and classical style into a single, eclectic
              whole. Blue domes. Colonnades. Terraces stacked into the
              hillside. A scene closer to a fairy tale than a floor plan.
            </p>
            <p className="mt-4 text-lg text-ink-soft leading-relaxed">
              He named it Villa Eva. Most mornings, decades later, you can
              still find him somewhere on the property — there is always
              one more thing he&rsquo;s noticed that could be better.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ink text-cream">
        <div className="max-w-3xl mx-auto px-6 md:px-10 py-24 md:py-32 text-center">
          <p className="eyebrow text-cream/70 mb-6">The family today</p>
          <h2 className="font-display text-3xl md:text-4xl leading-[1.15]">
            A real home. A real family.
          </h2>
          <p className="mt-8 text-lg text-cream/80 leading-relaxed">
            For more than 35 years, this family has welcomed travelers from
            everywhere with the same simple hospitality they&rsquo;d offer a
            friend. Today, the direction has passed to the next generation —
            Carlo, alongside his sisters and his wife Alma — who keep the
            spirit of the place exactly as it always was.
          </p>
          <div className="mt-14 grid sm:grid-cols-3 gap-8 text-left">
            {familyLine.map((person) => (
              <div key={person.name} className="border-t border-cream/20 pt-5">
                <p className="font-display text-xl">{person.name}</p>
                <p className="text-sm text-cream/60 mt-1">{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="max-w-3xl mx-auto px-6 md:px-10 py-24 text-center">
          <h2 className="font-display text-3xl md:text-4xl leading-[1.15]">
            Come see what one lifetime of imagination looks like.
          </h2>
          <Link href="/book-now" className="btn-primary mt-9">
            Book Your Stay
          </Link>
        </div>
      </section>
    </>
  );
}
