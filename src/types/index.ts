import type { LucideIcon } from "lucide-react";

export type ClassCategory = "All" | "Gym" | "Group" | "Sports" | "Home";

export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  label: string;
  value: string;
  helper: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
  accentClassName: string;
}

export interface GymClass {
  id: string;
  name: string;
  category: Exclude<ClassCategory, "All">;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  trainer: string;
  schedule: string;
  image: string;
  description: string;
  capacity: number;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface Trainer {
  name: string;
  specialty: string;
  experience: string;
  bio: string;
  avatar: string;
  socialLinks: SocialLink[];
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
}

export interface FooterGroup {
  title: string;
  links: NavItem[];
}
