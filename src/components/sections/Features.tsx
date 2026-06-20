import { AnimatedCard } from "@/components/shared/AnimatedCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { features } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Features() {
  return (
    <section id="features" className="bg-background py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Explore"
          title="Everything under one fitness pass"
          description="Move between gyms, coached workouts, sport facilities, and home programs without changing your routine."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <AnimatedCard key={feature.title} delay={index * 0.05}>
                <article className="h-full rounded-lg border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.025))] p-6 shadow-xl shadow-black/20">
                  <div className={cn("flex size-12 items-center justify-center rounded-md", feature.accentClassName)}>
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 text-xl font-extrabold">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{feature.description}</p>
                </article>
              </AnimatedCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
