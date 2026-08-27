import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata = { title: "The Garden and Pool — Villa Eva" };

export default function GardenAndPoolPage() {
  return (
    <>
      <PageHero
        image="/images/pool-trees-dappled.jpg"
        eyebrow="The Garden and Pool"
        alt="A pool beneath tall trees at Villa Eva"
        title="Your oasis on the island."
        objectPosition="bottom"
      />

      <section className="bg-cream">
        <div className="max-w-3xl mx-auto px-6 md:px-10 py-24 text-center">
          <p className="text-lg md:text-xl text-ink-soft leading-relaxed">
            Swim beneath the trees. Find a quiet corner in the garden. Let
            the afternoon pass without checking the time.
          </p>
        </div>
      </section>

      <section className="bg-sand">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div>
            <p className="eyebrow text-terracotta mb-6">A Garden, Not a Lawn</p>
            <h2 className="font-display text-3xl md:text-4xl leading-[1.15]">
              Giant cactus. Orchids. Lemon trees.
            </h2>
            <p className="mt-8 text-lg text-ink-soft leading-relaxed">
              Nothing here was shaped into rows or hedges. The garden was
              left to grow the way gardens on this island have always grown
              — dense, a little wild, and full of small surprises around
              every path. Every corner is a little different from the last.
            </p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <Image
              src="/images/bougainvillea-wall.jpg"
              alt="Bougainvillea cascading over a stone wall"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm order-2 md:order-1">
            <Image
              src="/images/pool-simple-outdoor.jpg"
              alt="The pool at golden hour"
              fill
              className="object-cover"
            />
          </div>
          <div className="order-1 md:order-2">
            <p className="eyebrow text-terracotta mb-6">The Pool</p>
            <h2 className="font-display text-3xl md:text-4xl leading-[1.15]">
              At the center of it all.
            </h2>
            <p className="mt-8 text-lg text-ink-soft leading-relaxed">
              The pool sits at the heart of the garden, ringed by sun
              loungers and the shade of the terrace. Start the day here
              before the island wakes up, rinse off the salt after an
              afternoon at the Blue Grotto, or just stay put — there&rsquo;s
              rarely a reason to leave.
            </p>
            <p className="mt-4 text-lg text-ink-soft leading-relaxed">
              Nearby, the snack bar serves sandwiches, salads and simple
              plates until five in the afternoon, with free Wi-Fi and a bar
              that stays open long after the sun goes down — on a clear
              night, the stars over Anacapri are hard to compete with.
            </p>
          </div>
        </div>
      </section>

      <section className="relative h-[60vh] min-h-[420px] w-full overflow-hidden">
        <Image
          src="/images/courtyard-arches-orange-tree.jpg"
          alt="A shaded Mediterranean courtyard"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/50" />
        <div className="relative z-10 h-full max-w-2xl mx-auto px-6 flex flex-col items-center justify-center text-center">
          <h2 className="font-display text-cream text-3xl md:text-4xl leading-[1.15]">
            Come find your own quiet corner.
          </h2>
          <Link href="/book-now" className="btn-primary mt-9">
            Book Your Stay
          </Link>
        </div>
      </section>
    </>
  );
}
