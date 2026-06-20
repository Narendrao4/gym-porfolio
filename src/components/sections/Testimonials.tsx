"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  const reduceMotion = useReducedMotion();
  const items = reduceMotion ? testimonials : [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="bg-background py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Member stories"
          title="Members love the freedom"
          description="A pass works best when it lets people move across formats without friction."
        />

        <div className="mt-12 overflow-hidden">
          <motion.div
            className="flex w-max gap-4"
            animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
            transition={reduceMotion ? undefined : { duration: 35, repeat: Infinity, ease: "linear" }}
          >
            {items.map((testimonial, index) => (
              <Card key={`${testimonial.name}-${index}`} className="w-80 shrink-0 sm:w-96">
                <CardContent className="p-6">
                  <div className="flex gap-1 text-amber-300" aria-label={`${testimonial.rating} star rating`}>
                    {Array.from({ length: testimonial.rating }).map((_, starIndex) => (
                      <Star key={starIndex} className="size-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="mt-5 text-base leading-7 text-zinc-100">{testimonial.quote}</blockquote>
                  <div className="mt-6 flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-extrabold">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
