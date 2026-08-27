import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { rooms } from "@/lib/site-data";

export const metadata = { title: "Rooms — Villa Eva" };

export default function RoomsPage() {
  return (
    <>
      <PageHero
        image="/images/room-garden-cottage.jpg"
        eyebrow="Where You'll Stay"
        alt="A garden cottage room at Villa Eva"
        title="Ten rooms. No two alike."
      />

      <section className="bg-cream">
        <div className="max-w-3xl mx-auto px-6 md:px-10 pt-20 pb-8 text-center">
          <p className="text-lg text-ink-soft leading-relaxed">
            Some are small cottages set right into the garden, with their own
            door to the outside. Others are romantic attic rooms with sea-view
            terraces. A few are small apartments built for families or a
            group of friends. All are bright, all have their own outdoor
            space, and none were designed to look like each other.
          </p>
        </div>
      </section>

      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-10 pb-24 md:pb-32 flex flex-col gap-20 md:gap-28">
          {rooms.map((room, i) => (
            <div
              key={room.slug}
              className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                <Image src={room.image} alt={room.name} fill className="object-cover" />
              </div>
              <div>
                <p className="eyebrow text-terracotta mb-4">{room.tagline}</p>
                <h2 className="font-display text-3xl md:text-4xl leading-[1.15]">
                  {room.name}
                </h2>
                <p className="mt-6 text-lg text-ink-soft leading-relaxed">
                  {room.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-ink-soft">
                  <span><strong className="text-ink">Sleeps:</strong> {room.capacity}</span>
                  <span><strong className="text-ink">Bed:</strong> {room.bed}</span>
                  <span><strong className="text-ink">Outdoor space:</strong> {room.outdoor}</span>
                </div>
                <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-ink-soft">
                  {room.amenities.map((a) => (
                    <li key={a} className="flex items-start gap-2">
                      <span className="text-terracotta mt-1">&middot;</span>
                      {a}
                    </li>
                  ))}
                </ul>
                <Link href="/book-now" className="btn-primary mt-8">
                  Check Availability
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
