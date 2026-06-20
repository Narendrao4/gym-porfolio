"use client";

import { ArrowRight, MapPin, Play, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { TextGenerateEffect } from "@/components/shared/TextGenerateEffect";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { heroStats, siteConfig, trustSignals } from "@/lib/data";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="top" className="relative isolate min-h-[92svh] overflow-hidden">
      <div className="absolute inset-0 -z-20">
        <video
          className="size-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={siteConfig.heroPoster}
          aria-hidden="true"
        >
          <source src={siteConfig.heroVideo} type="video/mp4" />
        </video>
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,10,0.38)_0%,rgba(10,10,10,0.58)_48%,rgba(10,10,10,0.96)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_18%,rgba(225,29,72,0.32),transparent_32%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-background to-transparent" />

      <div className="container-page flex min-h-[92svh] flex-col justify-center pb-14 pt-24 text-center">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto max-w-5xl"
        >
          <Badge variant="outline" className="border-primary/40 bg-primary/10 text-rose-100">
            <Sparkles className="mr-1 size-3" aria-hidden="true" />
            One pass. Every way to move.
          </Badge>
          <h1 className="mx-auto mt-6 max-w-5xl text-5xl font-extrabold leading-[0.98] text-foreground sm:text-7xl lg:text-8xl">
            <TextGenerateEffect words="Fitness that fits your day" />
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-100 sm:text-xl">
            {siteConfig.tagline} Book a center, join a class, play a sport, or train from home.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="#contact">
                Get the app
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#classes">
                <Play className="size-4" aria-hidden="true" />
                Explore workouts
              </a>
            </Button>
          </div>

          <div className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <div key={stat.label} className="rounded-lg border border-white/10 bg-black/40 p-4 backdrop-blur-md">
                <p className="text-2xl font-extrabold text-foreground">{stat.value}</p>
                <p className="mt-1 text-sm font-semibold text-zinc-200">{stat.label}</p>
                <p className="text-xs text-muted-foreground">{stat.helper}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.55 }}
          className="mx-auto mt-12 grid w-full max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {trustSignals.slice(0, 4).map((signal) => {
            const Icon = signal.icon;
            const isLocation = signal.label === "Nearby centers";

            return (
              <a
                key={signal.label}
                href={isLocation ? "#features" : "#pricing"}
                className="group flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-4 text-left backdrop-blur-md transition-colors hover:border-primary/60 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <span className="flex size-11 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  {isLocation ? <MapPin className="size-5" aria-hidden="true" /> : <Icon className="size-5" aria-hidden="true" />}
                </span>
                <span className="text-sm font-extrabold text-zinc-100">{signal.label}</span>
              </a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
