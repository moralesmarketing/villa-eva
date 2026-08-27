"use client";

import { useState } from "react";
import { business } from "@/lib/site-data";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [dates, setDates] = useState("");
  const [message, setMessage] = useState("");

  const inputClass =
    "w-full border-b border-ink/20 bg-transparent py-3 focus:outline-none focus:border-terracotta transition-colors";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Inquiry from ${name || "the website"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nDates: ${dates}\n\n${message}`
    );
    window.location.href = `mailto:${business.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div>
        <label className="text-sm eyebrow text-ink-soft" htmlFor="name">Name</label>
        <input id="name" required value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
      </div>
      <div>
        <label className="text-sm eyebrow text-ink-soft" htmlFor="email">Email</label>
        <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
      </div>
      <div>
        <label className="text-sm eyebrow text-ink-soft" htmlFor="dates">Preferred Dates</label>
        <input id="dates" value={dates} onChange={(e) => setDates(e.target.value)} placeholder="e.g. June 12–18" className={inputClass} />
      </div>
      <div>
        <label className="text-sm eyebrow text-ink-soft" htmlFor="message">Message</label>
        <textarea id="message" required rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className={inputClass} />
      </div>
      <button type="submit" className="btn-primary w-fit mt-2">
        Send Message
      </button>
    </form>
  );
}
