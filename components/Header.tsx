"use client";

import Link from "next/link";
import { useState } from "react";
import { nav } from "@/lib/site-data";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-ink/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-20 gap-6">
        <Link href="/" className="font-display text-2xl tracking-wide shrink-0">
          Villa Eva
        </Link>

        <nav className="hidden xl:flex items-center gap-6 2xl:gap-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="eyebrow text-ink-soft hover:text-terracotta transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden xl:block shrink-0">
          <Link href="/book-now" className="btn-primary whitespace-nowrap">
            Book Your Stay
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="xl:hidden flex flex-col gap-1.5 w-8 h-8 items-center justify-center shrink-0"
        >
          <span
            className={`block h-px w-6 bg-ink transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-ink transition-opacity ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-ink transition-transform ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <div className="xl:hidden border-t border-ink/10 bg-cream px-6 py-6 flex flex-col gap-5">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="eyebrow text-ink-soft"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/book-now"
            onClick={() => setOpen(false)}
            className="btn-primary w-full"
          >
            Book Your Stay
          </Link>
        </div>
      )}
    </header>
  );
}
