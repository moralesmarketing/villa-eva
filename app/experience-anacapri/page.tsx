import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { anacapriPlaces, excursions } from "@/lib/site-data";

export const metadata = { title: "Experience Anacapri — Villa Eva" };

export default function ExperienceAnacapriPage() {
  return (
    <>
      <PageHero
        image="/images/capri-cliffs-sea-stacks.jpg"
        eyebrow="Experience Anacapri"
        alt="The cliffs and sea stacks off Capri"
        title="Close to Capri. Closer to the soul of the island."
      />

      <section className="bg-cream">
        <div className="max-w-3xl mx-auto px-6 md:px-10 py-24 text-center">
          <p className="text-lg md:text-xl text-ink-soft leading-relaxed">
            Capri is famous for fashion, yachts and polished storefronts.
            Anacapri is the quieter, greener side of the same island — where
            you can walk to the Blue Grotto, rest inside a living garden, and
            still be five minutes from everything else, whenever you want it.
          </p>
        </div>
      </section>

      <section className="bg-sand">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32">
          <div className="grid md:grid-cols-3 gap-8">
            {anacapriPlaces.map((place) => (
              <div key={place.name}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                  <Image src={place.image} alt={place.name} fill className="object-cover" />
                </div>
                <h3 className="font-display text-2xl mt-5">{place.name}</h3>
                <p className="text-ink-soft mt-2 leading-relaxed">{place.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-2 gap-12 md:gap-20">
          <div>
            <p className="eyebrow text-terracotta mb-6">On Foot</p>
            <h2 className="font-display text-3xl leading-[1.15] mb-8">
              Places you can reach without a car.
            </h2>
            <ul className="flex flex-col gap-3 text-lg text-ink-soft">
              {excursions.walking.map((place) => (
                <li key={place} className="border-b border-ink/10 pb-3">
                  {place}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-terracotta mb-6">For Walkers</p>
            <h2 className="font-display text-3xl leading-[1.15] mb-8">
              Trails that start right outside the gate.
            </h2>
            <ul className="flex flex-col gap-3 text-lg text-ink-soft">
              {excursions.trekking.map((place) => (
                <li key={place} className="border-b border-ink/10 pb-3">
                  {place}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-ink text-cream">
        <div className="max-w-3xl mx-auto px-6 md:px-10 py-24 md:py-32 text-center">
          <p className="eyebrow text-cream/70 mb-6">Getting Around</p>
          <h2 className="font-display text-3xl md:text-4xl leading-[1.15]">
            Rent a scooter, or don&rsquo;t.
          </h2>
          <p className="mt-8 text-lg text-cream/80 leading-relaxed">
            A scooter, rented at the port when you arrive, lets you cross
            the island at your own pace and park it right in our garden.
            Or skip it entirely — the bus to the Blue Grotto stops a few
            minutes from the villa, and Anacapri&rsquo;s center is an easy,
            pedestrian walk through streets that smell like someone&rsquo;s
            garden. Once you&rsquo;re here, ask us — we&rsquo;ll point you to
            whichever restaurant fits the night you&rsquo;re having.
          </p>
        </div>
      </section>

      <section className="bg-cream">
        <div className="max-w-3xl mx-auto px-6 md:px-10 py-24 text-center">
          <h2 className="font-display text-3xl md:text-4xl leading-[1.15]">
            See it for yourself.
          </h2>
          <Link href="/book-now" className="btn-primary mt-9">
            Book Your Stay
          </Link>
        </div>
      </section>
    </>
  );
}
