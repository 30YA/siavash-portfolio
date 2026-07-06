"use client";

import { Mail, MapPin, MessageSquareText, Send } from "lucide-react";
import { FormEvent, useState } from "react";

import { SectionHeading } from "@/components/portfolio/section-heading";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(`Portfolio contact from ${name || "visitor"}`);
    const body = encodeURIComponent(
      [`Name: ${name}`, `Email: ${email}`, "", message].join("\n")
    );

    window.location.href = `mailto:siavash.aghazadeh@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section className="py-14 sm:py-16" id="contact">
      <SectionHeading kicker="contact-us" title="Let us build something sharp" />
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="portfolio-card reveal-card p-5 sm:p-6">
          <div className="mb-5 grid h-12 w-12 place-items-center rounded-lg border border-[var(--portfolio-border)] bg-[var(--portfolio-elevated)] text-[var(--portfolio-accent)]">
            <MessageSquareText size={21} />
          </div>
          <h3 className="text-xl font-semibold text-[var(--portfolio-strong)]">
            Available for product-minded frontend work.
          </h3>
          <p className="mt-4 text-sm leading-7 text-[var(--portfolio-muted)]">
            Send the context, the product goal, or the rough idea. I usually
            think best when there is a real workflow to untangle.
          </p>
          <div className="mt-6 space-y-3 text-sm text-[var(--portfolio-muted)]">
            <a
              className="flex items-center gap-3 transition hover:text-[var(--portfolio-accent)]"
              href="mailto:siavash.aghazadeh@gmail.com"
            >
              <Mail size={16} />
              siavash.aghazadeh@gmail.com
            </a>
            <p className="flex items-center gap-3">
              <MapPin size={16} />
              Tehran, Iran
            </p>
          </div>
        </div>

        <form className="portfolio-card reveal-card grid gap-4 p-5 sm:p-6" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="contact-field">
              <span>Name</span>
              <input
                autoComplete="name"
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                required
                value={name}
              />
            </label>
            <label className="contact-field">
              <span>Email</span>
              <input
                autoComplete="email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                required
                type="email"
                value={email}
              />
            </label>
          </div>
          <label className="contact-field">
            <span>Message</span>
            <textarea
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Tell me what you want to ship..."
              required
              rows={6}
              value={message}
            />
          </label>
          <button className="primary-action w-full justify-center sm:w-fit" type="submit">
            <Send size={16} />
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}
