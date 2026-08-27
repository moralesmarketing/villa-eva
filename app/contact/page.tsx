import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { business } from "@/lib/site-data";

export const metadata = { title: "Contact — Villa Eva" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        image="/images/bougainvillea-wall.jpg"
        eyebrow="Contact"
        alt="Bougainvillea over a stone wall at Villa Eva"
        title="Send us a note."
      />

      <section className="bg-cream">
        <div className="max-w-5xl mx-auto px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-5 gap-16">
          <div className="md:col-span-2">
            <p className="eyebrow text-terracotta mb-4">Reach Us Directly</p>
            <div className="space-y-6 text-lg text-ink-soft">
              <div>
                <p className="text-sm eyebrow text-ink mb-1">Phone</p>
                <a href={`tel:${business.phone.replace(/\s/g, "")}`} className="hover:text-terracotta">
                  {business.phone}
                </a>
              </div>
              <div>
                <p className="text-sm eyebrow text-ink mb-1">Mobile</p>
                <a href={`tel:${business.mobile.replace(/\s/g, "")}`} className="hover:text-terracotta">
                  {business.mobile}
                </a>
              </div>
              <div>
                <p className="text-sm eyebrow text-ink mb-1">Email</p>
                <a href={`mailto:${business.email}`} className="hover:text-terracotta">
                  {business.email}
                </a>
              </div>
              <div>
                <p className="text-sm eyebrow text-ink mb-1">Address</p>
                <p>{business.address}</p>
              </div>
            </div>
          </div>
          <div className="md:col-span-3">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
