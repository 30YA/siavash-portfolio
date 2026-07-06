"use client";

import { Mail, MapPin, MessageSquareText, Send } from "lucide-react";
import { FormEvent, useState } from "react";

import { SectionHeading } from "@/components/portfolio/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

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
        <Card className="portfolio-card reveal-card">
          <CardContent className="p-5 sm:p-6">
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
          </CardContent>
        </Card>

        <Card className="portfolio-card reveal-card">
          <CardContent className="p-5 sm:p-6">
            <form className="grid gap-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <Label className="text-[var(--portfolio-muted)]">
                  <span>Name</span>
                  <Input
                    autoComplete="name"
                    className="h-11 rounded-lg border-[var(--portfolio-border)] bg-[var(--input)] px-3 text-[var(--portfolio-strong)] placeholder:text-[color-mix(in_srgb,var(--portfolio-muted)_72%,transparent)] focus-visible:border-[color-mix(in_srgb,var(--portfolio-accent)_70%,transparent)] focus-visible:ring-[color-mix(in_srgb,var(--portfolio-accent)_16%,transparent)]"
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    required
                    value={name}
                  />
                </Label>
                <Label className="text-[var(--portfolio-muted)]">
                  <span>Email</span>
                  <Input
                    autoComplete="email"
                    className="h-11 rounded-lg border-[var(--portfolio-border)] bg-[var(--input)] px-3 text-[var(--portfolio-strong)] placeholder:text-[color-mix(in_srgb,var(--portfolio-muted)_72%,transparent)] focus-visible:border-[color-mix(in_srgb,var(--portfolio-accent)_70%,transparent)] focus-visible:ring-[color-mix(in_srgb,var(--portfolio-accent)_16%,transparent)]"
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    required
                    type="email"
                    value={email}
                  />
                </Label>
              </div>
              <Label className="text-[var(--portfolio-muted)]">
                <span>Message</span>
                <Textarea
                  className="min-h-36 resize-none rounded-lg border-[var(--portfolio-border)] bg-[var(--input)] px-3 text-[var(--portfolio-strong)] placeholder:text-[color-mix(in_srgb,var(--portfolio-muted)_72%,transparent)] focus-visible:border-[color-mix(in_srgb,var(--portfolio-accent)_70%,transparent)] focus-visible:ring-[color-mix(in_srgb,var(--portfolio-accent)_16%,transparent)]"
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Tell me what you want to ship..."
                  required
                  rows={6}
                  value={message}
                />
              </Label>
              <Button
                className="h-11 w-full rounded-lg border border-[color-mix(in_srgb,var(--portfolio-accent)_82%,transparent)] bg-[var(--portfolio-accent-strong)] text-white hover:-translate-y-0.5 hover:bg-[var(--portfolio-accent)] sm:w-fit"
                size="lg"
                type="submit"
              >
                <Send size={16} />
                Send message
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
