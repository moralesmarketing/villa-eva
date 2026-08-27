import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { rooms, testimonials, anacapriPlaces } from "@/lib/site-data";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-[92vh] min-h-[560px] w-full overflow-hidden">
        <Image
          src="/images/hero-courtyard-ivy-pool.jpg"
          alt="A hidden garden courtyard at Villa Eva, vines over whitewashed walls, a quiet pool"
          fill
          priority
          className="object-cover object-bottom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-ink/40" />
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 md:px-10 flex flex-col justify-end pb-20 md:pb-28">
          <p className="eyebrow text-cream/80 mb-6">Anacapri, Isola di Capri</p>
          <h1 className="font-display text-cream text-5xl md:text-7xl leading-[1.05] max-w-3xl">
            Some hotels are built.
            <br />
            Villa Eva was created.
          </h1>
          <p className="mt-6 max-w-lg text-cream/85 text-lg leading-relaxed">
            A handmade family oasis in Anacapri, shaped by love, art and more
            than a lifetime of imagination.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/book-now" className="btn-primary">
              Book Your Stay
            </Link>
            <Link href="/our-story" className="btn-secondary text-cream">
              <span>Discover the Story</span>
            </Link>
          </div>
        </div>
      </section>

      {/* THE ARRIVAL */}
      <section className="bg-cream">
        <div className="max-w-4xl mx-auto px-6 md:px-10 py-24 md:py-32 text-center">
          <p className="eyebrow text-terracotta mb-6">The Arrival</p>
          <h2 className="font-display text-3xl md:text-5xl leading-[1.15]">
            Beyond Capri&rsquo;s crowds and polished storefronts, there is
            another island.
          </h2>
          <p className="mt-8 text-lg md:text-xl text-ink-soft leading-relaxed max-w-2xl mx-auto">
            Quieter. Greener. More human. Ten minutes on foot from the center
            of Anacapri, past gardens that spill over their own walls, hidden
            inside it is Villa Eva.
          </p>
        </div>
      </section>

      {/* THE STORY OF EVA AND VINCENZO */}
      <section className="bg-sand">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="order-2 md:order-1">
            <p className="eyebrow text-terracotta mb-6">Our Story</p>
            <h2 className="font-display text-4xl md:text-5xl leading-[1.1]">
              Built by a love story.
            </h2>
            <p className="mt-8 text-lg text-ink-soft leading-relaxed">
              This was Eva Balestrieri&rsquo;s childhood home. Then she met
              Vincenzo Parlato, a self-taught artist with an endless
              imagination. Over the decades, he transformed the house with
              his own hands — domes, arches, gardens, rooms and hidden
              corners unlike anything else on Capri.
            </p>
            <p className="mt-4 text-lg text-ink-soft leading-relaxed">
              He named it Villa Eva. Most mornings, you can still find him
              somewhere on the property, working — there is always one more
              thing to improve.
            </p>
            <Link
              href="/our-story"
              className="inline-block mt-8 eyebrow text-terracotta border-b border-terracotta pb-1"
            >
              Read the Full Story
            </Link>
          </div>
          <div className="order-1 md:order-2 grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] rounded-sm overflow-hidden translate-y-6">
              <Image
                src="/images/artisan-mosaic-hands.jpg"
                alt="Hands laying a mosaic by hand, tile by tile"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/4] rounded-sm overflow-hidden">
              <Image
                src="/images/courtyard-arches-orange-tree.jpg"
                alt="A handmade Mediterranean courtyard with arches and an orange tree"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* THE VILLA TODAY */}
      <section className="bg-ink text-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32">
          <SectionHeading
            eyebrow="The Villa Today"
            title={"Not designed all at once.\nDiscovered over a lifetime."}
            align="center"
            light
          />
          <p className="mt-8 max-w-2xl mx-auto text-center text-cream/75 text-lg leading-relaxed">
            Ten rooms, no two alike. A pool at the center of a garden thick
            with giant cactus, orchids and lemon trees. A snack bar that
            serves sandwiches until five and pours drinks under more stars
            than you&rsquo;ll know what to do with. The property is alive,
            layered, and still full of surprises.
          </p>
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "/images/pool-trees-dappled.jpg",
              "/images/bougainvillea-wall.jpg",
              "/images/room-garden-cottage.jpg",
              "/images/pool-simple-outdoor.jpg",
            ].map((src) => (
              <div key={src} className="relative aspect-square overflow-hidden rounded-sm">
                <Image src={src} alt="Villa Eva" fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROOMS */}
      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32">
          <SectionHeading
            eyebrow="Where You'll Stay"
            title={"Ten rooms.\nNo two alike."}
            align="center"
          />
          <div className="mt-14 grid md:grid-cols-3 gap-8">
            {rooms.slice(0, 3).map((room) => (
              <Link
                key={room.slug}
                href="/rooms"
                className="group block"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="eyebrow text-terracotta mt-5">{room.tagline}</p>
                <h3 className="font-display text-2xl mt-1">{room.name}</h3>
                <p className="text-ink-soft mt-2 text-sm">{room.capacity} &middot; {room.bed}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-14">
            <Link href="/rooms" className="btn-secondary text-ink">
              <span>See All Rooms</span>
            </Link>
          </div>
        </div>
      </section>

      {/* GARDEN AND POOL */}
      <section className="relative h-[80vh] min-h-[520px] w-full overflow-hidden">
        <Image
          src="/images/pool-trees-dappled.jpg"
          alt="A pool beneath tall trees at Villa Eva"
          fill
          className="object-cover object-bottom"
        />
        <div className="absolute inset-0 bg-ink/40" />
        <div className="relative z-10 h-full max-w-3xl mx-auto px-6 flex flex-col items-center justify-center text-center">
          <p className="eyebrow text-cream/80 mb-6">The Garden and Pool</p>
          <h2 className="font-display text-cream text-4xl md:text-6xl leading-[1.1]">
            Your oasis on the island.
          </h2>
          <p className="mt-6 text-cream/85 text-lg leading-relaxed max-w-xl">
            Swim beneath the trees. Find a quiet corner in the garden. Let
            the afternoon pass without checking the time.
          </p>
          <Link href="/garden-and-pool" className="btn-primary mt-9">
            Explore the Garden
          </Link>
        </div>
      </section>

      {/* ANACAPRI */}
      <section className="bg-sand">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32">
          <SectionHeading
            eyebrow="Experience Anacapri"
            title={"Close to Capri.\nCloser to the soul of the island."}
            align="center"
          />
          <div className="mt-14 grid md:grid-cols-3 gap-8">
            {anacapriPlaces.map((place) => (
              <div key={place.name}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                  <Image src={place.image} alt={place.name} fill className="object-cover" />
                </div>
                <h3 className="font-display text-xl mt-5">{place.name}</h3>
                <p className="text-ink-soft mt-2 text-sm leading-relaxed">{place.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-14">
            <Link href="/experience-anacapri" className="btn-secondary text-ink">
              <span>Explore Anacapri</span>
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL STRIP */}
      <section className="bg-terracotta text-cream">
        <div className="max-w-4xl mx-auto px-6 md:px-10 py-20 text-center">
          <p className="font-display text-2xl md:text-3xl italic leading-relaxed">
            &ldquo;{testimonials[1].quote}&rdquo;
          </p>
          <p className="eyebrow mt-6 text-cream/80">
            {testimonials[1].name}, {testimonials[1].origin}
          </p>
        </div>
      </section>

      {/* THE FAMILY */}
      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/family-terrace-dining-sunset.jpg"
              alt="A family terrace at dusk"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="eyebrow text-terracotta mb-6">The Family</p>
            <h2 className="font-display text-4xl md:text-5xl leading-[1.1]">
              A real home. A real family.
            </h2>
            <p className="mt-8 text-lg text-ink-soft leading-relaxed">
              For more than 35 years, this family has opened its home to
              travelers from everywhere. Eva and Vincenzo raised it; today
              their son Carlo runs it with his sisters and his wife Alma —
              a new generation keeping the same simple spirit alive.
            </p>
            <Link
              href="/our-story"
              className="inline-block mt-8 eyebrow text-terracotta border-b border-terracotta pb-1"
            >
              Meet the Family
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL BOOKING */}
      <section className="relative h-[85vh] min-h-[560px] w-full overflow-hidden">
        <Image
          src="/images/italian-coast-golden-hour.jpg"
          alt="Golden hour on the Italian coast"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-ink/10" />
        <div className="relative z-10 h-full max-w-2xl mx-auto px-6 flex flex-col items-center justify-end pb-24 text-center">
          <p className="text-cream/90 text-lg md:text-xl leading-relaxed">
            Villa Eva was never created to follow a trend. It grew
            naturally, one room, one garden and one idea at a time.
          </p>
          <p className="font-display text-cream text-3xl md:text-4xl mt-4">
            Come experience the Capri that still feels real.
          </p>
          <Link href="/book-now" className="btn-primary mt-9">
            Book Your Stay
          </Link>
        </div>
      </section>
    </>
  );
}
