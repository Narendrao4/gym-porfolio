import {
  Activity,
  BarChart3,
  Bike,
  CheckCircle2,
  Clock3,
  Dumbbell,
  Facebook,
  Instagram,
  MapPin,
  MonitorSmartphone,
  ShieldCheck,
  Timer,
  Trophy,
  Twitter,
  Users,
  Youtube
} from "lucide-react";

import type {
  ClassCategory,
  Feature,
  FooterGroup,
  GymClass,
  NavItem,
  PricingPlan,
  Stat,
  Testimonial,
  Trainer
} from "@/types";

export const siteConfig = {
  name: "Pulse.fit",
  tagline: "Gyms, group workouts, sports, and home fitness in one pass.",
  supportEmail: process.env.NEXT_PUBLIC_GYM_EMAIL ?? "hello@pulsefit.example",
  heroVideo:
    process.env.NEXT_PUBLIC_HERO_VIDEO_URL ??
    "https://videos.pexels.com/video-files/5319099/5319099-hd_1920_1080_25fps.mp4",
  heroPoster:
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2400&q=80"
};

export const navItems: NavItem[] = [
  { label: "Gyms", href: "#features" },
  { label: "Workouts", href: "#classes" },
  { label: "Passes", href: "#pricing" },
  { label: "Coaches", href: "#trainers" },
  { label: "Stories", href: "#testimonials" }
];

export const heroStats: Stat[] = [
  { label: "Centers", value: "42", helper: "across the city" },
  { label: "Formats", value: "18+", helper: "gym, sport, home" },
  { label: "Sessions", value: "900+", helper: "bookable weekly" }
];

export const features: Feature[] = [
  {
    title: "Premium Gyms",
    description: "Lift, run, stretch, and recover at high-quality centers with modern equipment.",
    icon: Dumbbell,
    accentClassName: "text-rose-200 bg-primary/10"
  },
  {
    title: "Group Workouts",
    description: "Book boxing, strength, dance, HIIT, and yoga sessions led by energetic coaches.",
    icon: Users,
    accentClassName: "text-violet-200 bg-violet-400/10"
  },
  {
    title: "Sports Access",
    description: "Play badminton, swim, train tennis, and join beginner-friendly sport slots.",
    icon: Trophy,
    accentClassName: "text-cyan-200 bg-cyan-300/10"
  },
  {
    title: "Home Fitness",
    description: "Follow guided workouts, mobility flows, and goal plans when you train at home.",
    icon: MonitorSmartphone,
    accentClassName: "text-emerald-200 bg-emerald-300/10"
  },
  {
    title: "Smart Booking",
    description: "Reserve sessions, switch centers, and track your weekly training rhythm fast.",
    icon: Clock3,
    accentClassName: "text-amber-200 bg-amber-300/10"
  },
  {
    title: "Progress Tracking",
    description: "Measure workouts, streaks, body metrics, and habits from one clean dashboard.",
    icon: BarChart3,
    accentClassName: "text-sky-200 bg-sky-300/10"
  }
];

export const classCategories: ClassCategory[] = ["All", "Gym", "Group", "Sports", "Home"];

export const gymClasses: GymClass[] = [
  {
    id: "open-gym",
    name: "Open Gym",
    category: "Gym",
    duration: "Anytime",
    difficulty: "Beginner",
    trainer: "Floor Coach",
    schedule: "Daily - 5:00 AM to 11:00 PM",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80",
    description: "Premium strength and cardio floor access with coached orientation for new members.",
    capacity: 80
  },
  {
    id: "strength-burn",
    name: "Strength Burn",
    category: "Group",
    duration: "50 min",
    difficulty: "Intermediate",
    trainer: "Maya Stone",
    schedule: "Mon, Wed, Fri - 7:00 AM",
    image: "https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?auto=format&fit=crop&w=1200&q=80",
    description: "A coached mix of dumbbells, kettlebells, sleds, and athletic strength circuits.",
    capacity: 24
  },
  {
    id: "boxing-energy",
    name: "Boxing Energy",
    category: "Group",
    duration: "45 min",
    difficulty: "Intermediate",
    trainer: "Dante Brooks",
    schedule: "Tue, Thu, Sat - 6:30 PM",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80",
    description: "Bag work, footwork, intervals, and conditioning in a loud group class format.",
    capacity: 22
  },
  {
    id: "pool-lanes",
    name: "Pool Lanes",
    category: "Sports",
    duration: "50 min",
    difficulty: "Beginner",
    trainer: "Swim Coach",
    schedule: "Daily - 6:00 AM to 10:00 PM",
    image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1200&q=80",
    description: "Book swim slots for endurance, recovery, lessons, or low-impact conditioning.",
    capacity: 12
  },
  {
    id: "badminton",
    name: "Badminton Play",
    category: "Sports",
    duration: "60 min",
    difficulty: "Beginner",
    trainer: "Court Partner",
    schedule: "Daily - Book by slot",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=80",
    description: "Court access with partner matching and beginner-friendly coaching blocks.",
    capacity: 8
  },
  {
    id: "home-fit",
    name: "Home Fit",
    category: "Home",
    duration: "20-45 min",
    difficulty: "Beginner",
    trainer: "App Coach",
    schedule: "On demand",
    image: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=1200&q=80",
    description: "No-equipment strength, yoga, dance, and mobility workouts for travel days.",
    capacity: 999
  }
];

export const trainers: Trainer[] = [
  {
    name: "Maya Stone",
    specialty: "Strength and HIIT",
    experience: "9 years",
    bio: "Maya keeps group sessions sharp, scalable, and full of energy.",
    avatar: "https://ui-avatars.com/api/?name=Maya+Stone&background=E11D48&color=ffffff&size=256",
    socialLinks: [
      { label: "Maya on Instagram", href: "https://instagram.com", icon: Instagram },
      { label: "Maya on Twitter", href: "https://twitter.com", icon: Twitter }
    ]
  },
  {
    name: "Dante Brooks",
    specialty: "Boxing and Conditioning",
    experience: "12 years",
    bio: "Dante blends boxing skill, athletic intervals, and confidence-building coaching.",
    avatar: "https://ui-avatars.com/api/?name=Dante+Brooks&background=0ea5e9&color=ffffff&size=256",
    socialLinks: [
      { label: "Dante on Instagram", href: "https://instagram.com", icon: Instagram },
      { label: "Dante on YouTube", href: "https://youtube.com", icon: Youtube }
    ]
  },
  {
    name: "Rina Patel",
    specialty: "Endurance and Sports",
    experience: "7 years",
    bio: "Rina programs running, rowing, swimming, and practical heart-rate work.",
    avatar: "https://ui-avatars.com/api/?name=Rina+Patel&background=10b981&color=ffffff&size=256",
    socialLinks: [
      { label: "Rina on Instagram", href: "https://instagram.com", icon: Instagram },
      { label: "Rina on Facebook", href: "https://facebook.com", icon: Facebook }
    ]
  },
  {
    name: "Leah Kim",
    specialty: "Yoga and Home Fitness",
    experience: "8 years",
    bio: "Leah designs restorative flows and app-based programs for busy weeks.",
    avatar: "https://ui-avatars.com/api/?name=Leah+Kim&background=f59e0b&color=111827&size=256",
    socialLinks: [
      { label: "Leah on Instagram", href: "https://instagram.com", icon: Instagram },
      { label: "Leah on Twitter", href: "https://twitter.com", icon: Twitter }
    ]
  }
];

export const pricingPlans: PricingPlan[] = [
  {
    name: "Starter Pass",
    price: "$29",
    period: "per month",
    description: "Simple access for home workouts and selected gym sessions.",
    features: ["Home workout library", "2 gym visits monthly", "Progress dashboard", "Habit reminders"]
  },
  {
    name: "Flex Pass",
    price: "$69",
    period: "per month",
    description: "The best everyday pass for gyms, classes, and sports.",
    isPopular: true,
    features: [
      "Unlimited gym access",
      "Unlimited group workouts",
      "Sports slot booking",
      "Monthly body scan",
      "Priority class reminders"
    ]
  },
  {
    name: "Unlimited Pass",
    price: "$129",
    period: "per month",
    description: "For members who want coaching, premium centers, and full flexibility.",
    features: [
      "Everything in Flex",
      "Premium center access",
      "4 personal coaching sessions",
      "Nutrition consultation",
      "Concierge slot support"
    ]
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Avery Quinn",
    role: "Flex Pass member",
    quote: "I can lift on weekdays, book boxing on Saturday, and still follow a home workout when I travel.",
    rating: 5,
    avatar: "https://ui-avatars.com/api/?name=Avery+Quinn&background=E11D48&color=ffffff&size=128"
  },
  {
    name: "Noah Ellis",
    role: "Gym and sports member",
    quote: "The pass makes it easy to switch from gym sessions to badminton without juggling different bookings.",
    rating: 5,
    avatar: "https://ui-avatars.com/api/?name=Noah+Ellis&background=0284c7&color=ffffff&size=128"
  },
  {
    name: "Samira Cole",
    role: "Morning class regular",
    quote: "The app-like booking flow and coached group workouts make consistency feel almost automatic.",
    rating: 5,
    avatar: "https://ui-avatars.com/api/?name=Samira+Cole&background=16a34a&color=ffffff&size=128"
  },
  {
    name: "Theo Martin",
    role: "Unlimited Pass member",
    quote: "Premium gym access plus personal coaching helped me train smarter without overthinking every week.",
    rating: 5,
    avatar: "https://ui-avatars.com/api/?name=Theo+Martin&background=f59e0b&color=111827&size=128"
  }
];

export const footerGroups: FooterGroup[] = [
  {
    title: "Explore",
    links: [
      { label: "Gyms", href: "#features" },
      { label: "Workouts", href: "#classes" },
      { label: "Passes", href: "#pricing" }
    ]
  },
  {
    title: "Coaching",
    links: [
      { label: "Coaches", href: "#trainers" },
      { label: "Stories", href: "#testimonials" },
      { label: "Download App", href: "#contact" }
    ]
  },
  {
    title: "Support",
    links: [
      { label: "Email", href: `mailto:${siteConfig.supportEmail}` },
      { label: "Centers", href: "#features" },
      { label: "Memberships", href: "#pricing" }
    ]
  }
];

export const footerSocialLinks = [
  { label: "Instagram", href: "https://instagram.com", icon: Instagram },
  { label: "Facebook", href: "https://facebook.com", icon: Facebook },
  { label: "YouTube", href: "https://youtube.com", icon: Youtube }
];

export const trustSignals = [
  { label: "Book in seconds", icon: MonitorSmartphone },
  { label: "Nearby centers", icon: MapPin },
  { label: "Coach-led classes", icon: ShieldCheck },
  { label: "Goal-based plans", icon: CheckCircle2 },
  { label: "Quick sessions", icon: Timer },
  { label: "Cardio, strength, sport", icon: Bike },
  { label: "Measured progress", icon: Activity }
];
