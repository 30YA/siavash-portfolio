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

    const subject = encodeURIComponent(
      `Portfolio contact from ${name || "visitor"}`,
    );
    const body = encodeURIComponent(
      [`Name: ${name}`, `Email: ${email}`, "", message].join("\n"),
    );

    window.location.href = `mailto:siavash.aghazadeh@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section className="py-14 sm:py-16" id="contact">
      <SectionHeading
        kicker="contact-us"
        title="Let us build something sharp"
      />
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <Card className="portfolio-card reveal-card">
          <CardContent className="p-5 sm:p-6">
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-lg border border-border bg-secondary text-ring">
              <MessageSquareText size={21} />
            </div>
            <h3 className="text-xl font-semibold text-secondary-foreground">
              Available for product-minded frontend work.
            </h3>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Send the context, the product goal, or the rough idea. I usually
              think best when there is a real workflow to untangle.
            </p>
            <div className="mt-6 space-y-3 text-sm text-muted-foreground">
              <a
                className="flex min-w-0 items-center gap-3 transition hover:text-ring"
                href="mailto:siavash.aghazadeh@gmail.com"
              >
                <Mail className="shrink-0" size={16} />
                <span className="min-w-0 break-all">
                  siavash.aghazadeh@gmail.com
                </span>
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
                <Label className="text-muted-foreground">
                  <span>Name</span>
                  <Input
                    autoComplete="name"
                    className="h-11 rounded-lg border-border bg-input px-3 text-secondary-foreground placeholder:text-muted-foreground/70 focus-visible:border-ring/70 focus-visible:ring-ring/15"
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    required
                    value={name}
                  />
                </Label>
                <Label className="text-muted-foreground">
                  <span>Email</span>
                  <Input
                    autoComplete="email"
                    className="h-11 rounded-lg border-border bg-input px-3 text-secondary-foreground placeholder:text-muted-foreground/70 focus-visible:border-ring/70 focus-visible:ring-ring/15"
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    required
                    type="email"
                    value={email}
                  />
                </Label>
              </div>
              <Label className="text-muted-foreground">
                <span>Message</span>
                <Textarea
                  className="min-h-36 resize-none rounded-lg border-border bg-input px-3 text-secondary-foreground placeholder:text-muted-foreground/70 focus-visible:border-ring/70 focus-visible:ring-ring/15"
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Tell me what you want to ship..."
                  required
                  rows={6}
                  value={message}
                />
              </Label>
              <Button
                className="h-11 w-full rounded-lg border border-ring/80 bg-primary text-white hover:-translate-y-0.5 hover:bg-ring sm:w-fit"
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
