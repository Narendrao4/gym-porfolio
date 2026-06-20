import { CheckCircle2 } from "lucide-react";

import { AnimatedCard } from "@/components/shared/AnimatedCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { pricingPlans } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" className="border-y border-white/10 bg-surface py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Passes"
          title="Choose your way to access fitness"
          description="Flexible monthly passes for home workouts, gyms, coached classes, sports, and premium support."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <AnimatedCard key={plan.name} delay={index * 0.06}>
              <Card
                className={cn(
                  "relative flex h-full flex-col overflow-hidden",
                  plan.isPopular && "border-primary/70 shadow-primary/15"
                )}
              >
                {plan.isPopular ? (
                  <div className="absolute right-5 top-5">
                    <Badge>Most Popular</Badge>
                  </div>
                ) : null}
                <CardHeader className="p-6">
                  <h3 className="text-2xl font-extrabold">{plan.name}</h3>
                  <p className="min-h-12 text-sm leading-6 text-muted-foreground">{plan.description}</p>
                  <div className="mt-5 flex items-end gap-2">
                    <span className="text-5xl font-extrabold">{plan.price}</span>
                    <span className="pb-2 text-sm text-muted-foreground">{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col p-6 pt-0">
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-3 text-sm text-zinc-200">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-300" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="mt-8 w-full" variant={plan.isPopular ? "default" : "outline"}>
                    <a href="#contact">Choose {plan.name}</a>
                  </Button>
                </CardContent>
              </Card>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
