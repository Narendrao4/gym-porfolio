"use client";

import { CalendarCheck, Clock, Users } from "lucide-react";
import Image from "next/image";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { classCategories, gymClasses } from "@/lib/data";
import type { GymClass } from "@/types";

const difficultyClassNames: Record<GymClass["difficulty"], string> = {
  Beginner: "border-emerald-300/20 bg-emerald-300/10 text-emerald-200",
  Intermediate: "border-amber-300/20 bg-amber-300/10 text-amber-100",
  Advanced: "border-primary/25 bg-primary/10 text-rose-100"
};

export function Classes() {
  return (
    <section id="classes" className="border-y border-white/10 bg-surface py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Workouts"
          title="Book what you feel like doing today"
          description="A simple, single-scroll menu of gym access, group training, sport slots, and home programs."
        />

        <Tabs defaultValue="All" className="mt-12">
          <div className="overflow-x-auto pb-1">
            <TabsList className="min-w-max">
              {classCategories.map((category) => (
                <TabsTrigger key={category} value={category}>
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {classCategories.map((category) => {
            const filteredClasses =
              category === "All" ? gymClasses : gymClasses.filter((gymClass) => gymClass.category === category);

            return (
              <TabsContent key={category} value={category}>
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {filteredClasses.map((gymClass) => (
                    <Card key={gymClass.id} className="overflow-hidden">
                      <div className="relative aspect-[16/10] w-full">
                        <Image
                          src={gymClass.image}
                          alt={`${gymClass.name} training class`}
                          fill
                          sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                        <Badge className="absolute left-4 top-4">{gymClass.category}</Badge>
                      </div>
                      <CardContent className="p-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <h3 className="text-xl font-extrabold">{gymClass.name}</h3>
                            <p className="mt-2 text-sm leading-6 text-muted-foreground">{gymClass.description}</p>
                          </div>
                          <Badge variant="outline" className={difficultyClassNames[gymClass.difficulty]}>
                            {gymClass.difficulty}
                          </Badge>
                        </div>

                        <div className="mt-5 grid gap-3 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Clock className="size-4 text-primary" aria-hidden="true" />
                            {gymClass.duration}
                          </div>
                          <div className="flex items-center gap-2">
                            <CalendarCheck className="size-4 text-primary" aria-hidden="true" />
                            {gymClass.schedule}
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="size-4 text-primary" aria-hidden="true" />
                            {gymClass.capacity === 999 ? gymClass.trainer : `${gymClass.trainer} - ${gymClass.capacity} spots`}
                          </div>
                        </div>

                        <Button asChild className="mt-6 w-full" variant="outline">
                          <a href="#contact">
                            <CalendarCheck className="size-4" aria-hidden="true" />
                            Book
                          </a>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
}
