import PageHero from "@/components/PageHero";
import { business } from "@/lib/site-data";

export const metadata = { title: "Getting Here — Villa Eva" };

export default function GettingHerePage() {
  return (
    <>
      <PageHero
        image="/images/capri-cliffs-sea-stacks.jpg"
        eyebrow="Getting Here"
        alt="The coastline near Capri"
        title="Getting to Villa Eva."
      />

      <section className="bg-cream">
        <div className="max-w-3xl mx-auto px-6 md:px-10 py-24 md:py-32">
          <p className="eyebrow text-terracotta mb-4">From the Port of Capri</p>
          <h2 className="font-display text-2xl md:text-3xl leading-[1.3] mb-6">
            Two ways to reach us.
          </h2>
          <div className="space-y-6 text-lg text-ink-soft leading-relaxed">
            <p>
              <strong className="text-ink">By taxi</strong> — roughly
              &euro;30&ndash;35, direct from the port.
            </p>
            <p>
              <strong className="text-ink">By bus</strong> — about &euro;1.80
              per person, per ride. Take the bus toward Anacapri, change at
              Piazza Pace for the Blue Grotto bus, and ask the driver to
              stop at Villa Eva.
            </p>
            <p>
              Once you&rsquo;re in Anacapri, call us — if we&rsquo;re free,
              we&rsquo;re happy to come meet you at the center.
            </p>
          </div>

          <div className="mt-16 grid sm:grid-cols-2 gap-8">
            <div className="border-t border-ink/10 pt-6">
              <p className="eyebrow text-terracotta mb-2">On Foot</p>
              <p className="text-ink-soft leading-relaxed">
                Villa Eva is about 15&ndash;20 minutes on foot from the
                center of Anacapri, through pedestrian streets lined with
                gardens.
              </p>
            </div>
            <div className="border-t border-ink/10 pt-6">
              <p className="eyebrow text-terracotta mb-2">Nearby</p>
              <p className="text-ink-soft leading-relaxed">
                The Damecuta archaeological site is a short walk away. The
                Blue Grotto is 20&ndash;30 minutes on foot, or 5&ndash;6
                minutes by bus, which stops just a few minutes from our
                gate.
              </p>
            </div>
          </div>

          <div className="mt-16 border-t border-ink/10 pt-10">
            <p className="eyebrow text-terracotta mb-4">Our Address</p>
            <p className="font-display text-2xl">{business.name}</p>
            <p className="text-ink-soft mt-2">{business.address}</p>
            <div className="mt-8 aspect-video w-full overflow-hidden rounded-sm">
              <iframe
                title="Map to Villa Eva"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                src="https://www.google.com/maps?q=Villa+Eva,+Via+La+Fabbrica,+8,+Anacapri&output=embed"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
