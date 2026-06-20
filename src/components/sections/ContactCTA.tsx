"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const contactEmail = process.env.NEXT_PUBLIC_GYM_EMAIL ?? "hello@pulsefit.example";

export function ContactCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedEmail = email.trim();
    const subject = encodeURIComponent("Pulse.fit free trial request");
    const body = encodeURIComponent(
      `Hi Pulse.fit team,\n\nI would like to start a free trial. My email is ${trimmedEmail}.\n\nThanks.`
    );

    setSubmitted(true);
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="bg-background py-24">
      <div className="container-page">
        <div className="overflow-hidden rounded-lg bg-[linear-gradient(135deg,#e11d48_0%,#7f1d1d_42%,#164e63_100%)] p-6 shadow-2xl shadow-primary/20 sm:p-10 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-extrabold uppercase text-rose-100">Download the app</p>
              <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                Start with a free trial session
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-rose-50/90">
                Enter your email and we will send the app link, center list, and the best pass for your city.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="rounded-lg border border-white/20 bg-black/30 p-4 backdrop-blur-md">
              <label htmlFor="contact-email" className="text-sm font-semibold text-white">
                Email address
              </label>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Mail
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-rose-100/70"
                    aria-hidden="true"
                  />
                  <Input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="border-white/25 bg-white/10 pl-10 text-white placeholder:text-rose-100/65"
                  />
                </div>
                <Button type="submit" size="lg" className="bg-white text-zinc-950 hover:bg-rose-50">
                  Get Link
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </div>
              <p className="mt-3 text-sm text-rose-50/85" aria-live="polite">
                {submitted ? "Opening your email client with a free trial request." : `We reply from ${contactEmail}.`}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
