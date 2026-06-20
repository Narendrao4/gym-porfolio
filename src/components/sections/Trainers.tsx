import { ArrowUpRight } from "lucide-react";

import { AnimatedCard } from "@/components/shared/AnimatedCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { trainers } from "@/lib/data";

export function Trainers() {
  return (
    <section id="trainers" className="bg-background py-24">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="Coaches"
            title="Expert-led sessions without the intimidation"
            description="Coaches guide group rooms, gym floors, sports slots, and home plans so every member knows what to do next."
          />
          <div className="rounded-lg border border-white/10 bg-white/5 p-5 text-sm leading-6 text-muted-foreground">
            Classes are capped so coaches can correct movement, keep energy high, and make each format beginner-friendly.
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {trainers.map((trainer, index) => (
            <AnimatedCard key={trainer.name} delay={index * 0.05}>
              <Card className="h-full">
                <CardContent className="flex h-full flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <Avatar className="size-16 border border-white/10">
                      <AvatarImage src={trainer.avatar} alt={trainer.name} />
                      <AvatarFallback>{trainer.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <ArrowUpRight className="size-5 text-muted-foreground" aria-hidden="true" />
                  </div>
                  <div className="mt-6">
                    <h3 className="text-xl font-extrabold">{trainer.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-primary">{trainer.specialty}</p>
                    <p className="mt-3 text-sm text-muted-foreground">{trainer.experience} experience</p>
                    <p className="mt-4 text-sm leading-6 text-zinc-300">{trainer.bio}</p>
                  </div>
                  <div className="mt-auto flex gap-2 pt-6">
                    {trainer.socialLinks.map((social) => {
                      const Icon = social.icon;

                      return (
                        <Button key={social.label} asChild variant="outline" size="icon">
                          <a href={social.href} aria-label={social.label} title={social.label}>
                            <Icon className="size-4" aria-hidden="true" />
                          </a>
                        </Button>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
