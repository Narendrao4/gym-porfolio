import { Classes } from "@/components/sections/Classes";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { Pricing } from "@/components/sections/Pricing";
import { Testimonials } from "@/components/sections/Testimonials";
import { Trainers } from "@/components/sections/Trainers";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Classes />
      <Trainers />
      <Pricing />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
