import Link from "next/link";
import { business, nav } from "@/lib/site-data";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/90">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid gap-10 md:grid-cols-3">
        <div>
          <div className="font-display text-2xl mb-3">Villa Eva</div>
          <p className="text-sm text-cream/70 leading-relaxed max-w-xs">
            A home built by hand. A hotel created by love. The Capri that
            still feels real.
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm text-cream/80">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-terracotta transition-colors w-fit">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="text-sm text-cream/70 leading-relaxed">
          <p>{business.address}</p>
          <p className="mt-2">
            <a href={`tel:${business.phone.replace(/\s/g, "")}`} className="hover:text-terracotta transition-colors">
              {business.phone}
            </a>
          </p>
          <p>
            <a href={`mailto:${business.email}`} className="hover:text-terracotta transition-colors">
              {business.email}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-cream/10 py-6 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} Villa Eva, Anacapri — Isola di Capri
      </div>
    </footer>
  );
}
