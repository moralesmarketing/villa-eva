import PageHero from "@/components/PageHero";
import { business } from "@/lib/site-data";

export const metadata = { title: "Book Your Stay — Villa Eva" };

const otaLinks = [
  {
    name: "Booking.com",
    href: "https://www.booking.com/searchresults.html?aid=311088&label=villa-eva-anacapri-Y7uLUaBLr1TRM9v_5ItqyQS162172901933%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-14118755485%3Alp9031210%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YcGt_tphEo8pwlnpZl8ajsA&city=-110381&highlighted_hotels=1041078",
  },
  {
    name: "Expedia",
    href: "https://www.expedia.com/Golem-Hotels-Vila-Eva.h126846877.Hotel-Information",
  },
  {
    name: "Tripadvisor",
    href: "https://www.tripadvisor.com/Hotel_Review-s1?geo=488299&detail=310193",
  },
];

export default function BookNowPage() {
  return (
    <>
      <PageHero
        image="/images/hero-courtyard-ivy-pool.jpg"
        eyebrow="Book Your Stay"
        alt="The courtyard pool at Villa Eva"
        title="Come stay with us."
      />

      <section className="bg-cream">
        <div className="max-w-3xl mx-auto px-6 md:px-10 py-24 md:py-32 text-center">
          <p className="eyebrow text-terracotta mb-6">Book Direct</p>
          <h2 className="font-display text-3xl md:text-4xl leading-[1.15]">
            Call or write to us directly.
          </h2>
          <p className="mt-8 text-lg text-ink-soft leading-relaxed">
            We&rsquo;re a small, family-run house — the fastest way to check
            availability and get a real answer is to call or email us
            directly. Tell us your dates and how many of you are traveling,
            and we&rsquo;ll take it from there.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a href={`tel:${business.phone.replace(/\s/g, "")}`} className="btn-primary">
              Call {business.phone}
            </a>
            <a href={`mailto:${business.email}`} className="btn-secondary text-ink">
              <span>{business.email}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-sand">
        <div className="max-w-3xl mx-auto px-6 md:px-10 py-24 text-center">
          <p className="eyebrow text-terracotta mb-6">Prefer to Book Online?</p>
          <h2 className="font-display text-2xl md:text-3xl leading-[1.3] mb-10">
            You can also find us on:
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {otaLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-ink"
              >
                <span>{link.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
