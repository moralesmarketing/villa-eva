import Image from "next/image";
import PageHero from "@/components/PageHero";

export const metadata = { title: "Gallery — Villa Eva" };

const galleryImages = [
  { src: "/images/hero-courtyard-ivy-pool.jpg", alt: "A hidden garden courtyard and pool" },
  { src: "/images/bougainvillea-wall.jpg", alt: "Bougainvillea over a stone wall" },
  { src: "/images/courtyard-arches-orange-tree.jpg", alt: "A handmade Mediterranean courtyard" },
  { src: "/images/pool-trees-dappled.jpg", alt: "The pool beneath tall trees" },
  { src: "/images/room-garden-cottage.jpg", alt: "A garden cottage room" },
  { src: "/images/artisan-mosaic-hands.jpg", alt: "Hands laying mosaic tile" },
  { src: "/images/room-family-apartment.jpg", alt: "A spacious family room" },
  { src: "/images/pool-simple-outdoor.jpg", alt: "The pool at golden hour" },
  { src: "/images/bougainvillea-detail-pink.jpg", alt: "A bougainvillea-covered building nearby" },
  { src: "/images/room-detail-color.jpg", alt: "A room detail" },
  { src: "/images/blue-grotto-capri.jpg", alt: "A sea grotto near Anacapri" },
  { src: "/images/capri-cliffs-sea-stacks.jpg", alt: "The Faraglioni sea stacks off Capri" },
  { src: "/images/family-terrace-dining-sunset.jpg", alt: "An evening terrace" },
  { src: "/images/italian-coast-golden-hour.jpg", alt: "Golden hour on the Italian coast" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        image="/images/room-detail-color.jpg"
        eyebrow="Gallery"
        alt="Detail of a room at Villa Eva"
        title="Photos of rooms, the pool and the snack bar."
      />
      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32">
          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {galleryImages.map((img) => (
              <div key={img.src} className="relative overflow-hidden rounded-sm break-inside-avoid">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
