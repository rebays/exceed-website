/** Site content shared across pages. Edit copy here, not in components. */

export const contact = {
  email: "simbi@exceed.com.sb",
  phoneDisplay: "+677 7421687 | 39333",
  phoneHref: "tel:+6777421687",
  address: ["Room 19, Level 1", "Capital Park", "Honiara, Solomon Islands"],
};

export const navItems = [
  { name: "Work", href: "/portfolio" },
  { name: "Solutions", href: "/solutions" },
  { name: "About", href: "/about" },
];

export type ServiceIcon = "brand" | "signage" | "wrap" | "software" | "print" | "fabrication";

/** An image or looping video that fills a panel; `null` shows a placeholder instead. */
export type ProjectMedia =
  | { type: "image"; src: string }
  /** `poster` is a still from the video, shown until the video starts playing. */
  | { type: "video"; src: string; poster?: string }
  | null;

/**
 * `media` fills the service's panel; leave it out to show the brand glow and a large icon.
 */
export const services: { title: string; desc: string; icon: ServiceIcon; media?: ProjectMedia }[] = [
  {
    title: "Design & Branding",
    desc: "Identity, rebrands, social media and photography in one consistent voice.",
    icon: "brand",
  },
  {
    title: "Signage & Billboards",
    desc: "LED signs, lightboxes and billboards, built and installed to last outdoors.",
    icon: "signage",
  },
  {
    title: "Vehicle Wraps",
    desc: "Fleet, vehicle and boat wraps, one-way vision and frosting.",
    icon: "wrap",
  },
  {
    title: "Software Development",
    desc: "Websites, custom apps and system integrations built around your business.",
    icon: "software",
  },
  {
    title: "Print & Merchandise",
    desc: "Posters, business cards, PVC ID cards, apparel and merchandise, finished to spec.",
    icon: "print",
  },
  {
    title: "Fabrication & Displays",
    desc: "Welding, fabrication and premium media displays for spaces that need to impress.",
    icon: "fabrication",
  },
];

/** Service tags used on project cards, in the order they're listed. */
export type ServiceTag =
  | "Branding"
  | "Signage"
  | "Wraps"
  | "Print"
  | "Fabrication"
  | "Install"
  | "Software"
  | "Deployment";

// Shown on the homepage (first four) and the Work page. `media: null` shows a neutral image slot
// until a real photo is added to public/ and referenced here.
export const projects: {
  /** Services used on the job, shown in bold as the card's main text. */
  tags: ServiceTag[];
  media: ProjectMedia;
}[] = [
  {
    tags: ["Branding", "Signage"],
    media: { type: "image", src: "/hero-image.jpg" },
  },
  {
    tags: ["Software", "Deployment"],
    media: null,
  },
  {
    tags: ["Print", "Wraps"],
    media: { type: "video", src: "/videos/print-1.mp4" },
  },
  {
    tags: ["Fabrication", "Install"],
    media: { type: "image", src: "/printer.jpg" },
  },
];

export const partners = ["ORG Clinic", "Rebays", "OVO"];

// White one-colour logos for the hero. `displayHeight` is in px,
// tuned so wide wordmarks and tall crests carry similar visual weight.
export const heroClients = [
  { name: "Our Telekom", src: "/clients/our-telekom.png", width: 497, height: 240, displayHeight: 36 },
  { name: "Oceania Football Confederation", src: "/clients/ofc.png", width: 320, height: 235, displayHeight: 34 },
  { name: "Solomon Submarine Cable", src: "/clients/siscc.png", width: 529, height: 261, displayHeight: 32 },
  { name: "Solomon Islands Government", src: "/clients/solomon-islands-government.png", width: 199, height: 240, displayHeight: 46 },
  { name: "Australian Government Department of Foreign Affairs and Trade", src: "/clients/dfat.png", width: 1375, height: 240, displayHeight: 30 },
];

export const stats = [
  { label: "Founded", value: "2022" },
  { label: "Enterprise clients", value: "200+" },
];

export const processSteps = [
  { title: "Discovery", time: "2–3 days", desc: "We study the brand, the market and the constraints first." },
  { title: "Strategy", time: "3–5 days", desc: "We decide what matters before we make anything." },
  { title: "Concept", time: "4–5 days", desc: "Directions are explored and pressure-tested." },
  { title: "Build", time: "1–4 weeks", desc: "Design files become signage, print and software, to spec." },
  { title: "Delivery", time: "Ongoing", desc: "Installed, tested and supported. We launch when it's ready." },
];

export const leaders = [
  { name: "Simbi Jama", role: "Founder & CEO", bio: "15 years in enterprise strategy. The first and last eye on every project." },
  { name: "Mikemachris Bentley", role: "General Manager", bio: "Pairs years of creative mastery with executive oversight across growth and delivery." },
  { name: "Bradon Tupiti", role: "Chief Technology Officer", bio: "Distributed systems and cloud architecture behind every software build." },
  { name: "Carlos Saliga", role: "Head of Global Operations", bio: "Keeps scope, timelines and fabrication running without drama." },
];

export type ServiceTrack = "branding" | "software";

export type Tier = {
  name: string;
  desc: string;
  features: string[];
  featured?: boolean;
};

/** Pricing toggle options, in display order. The first is the default. */
export const serviceTracks: { id: ServiceTrack; label: string }[] = [
  { id: "branding", label: "Brand & Signage" },
  { id: "software", label: "Software Development" },
];

// Each track lists the same tiers in the same order, so the cards stay put when the toggle switches.
export const tiers: Record<ServiceTrack, Tier[]> = {
  branding: [
    {
      name: "Project",
      desc: "Defined work with a clear scope.",
      features: ["Brand identity or signage", "One active workstream", "Milestone-based delivery"],
    },
    {
      name: "Advanced",
      desc: "Broader scope, deeper involvement.",
      features: ["Brand, print & signage rollout", "Direct senior access", "Priority scheduling"],
      featured: true,
    },
    {
      name: "Signature",
      desc: "End-to-end execution for complex work.",
      features: ["Full-scope design & fabrication", "Multiple workstreams", "Senior-led team"],
    },
  ],
  software: [
    {
      name: "Project",
      desc: "High-performance websites & customer portals.",
      features: ["Professional web development", "Single delivery track", "Milestone-based delivery"],
    },
    {
      name: "Advanced",
      desc: "Bespoke applications & connected workflows.",
      features: ["Custom software & web apps", "System & data integrations", "Direct senior engineer access"],
      featured: true,
    },
    {
      name: "Signature",
      desc: "End-to-end architecture & cloud rollout.",
      features: ["Fintech & logistics systems", "Cloud-native AWS & Azure setup", "DevOps, support & SLA options"],
    },
  ],
};

export const faqs = [
  {
    q: "How do we start working together?",
    a: "A short call to understand scope, timeline and priorities. If there's a fit, we define the engagement and start with a clear plan.",
  },
  {
    q: "Who will I work with day to day?",
    a: "The person who scopes the work stays involved throughout, from design through fabrication or development.",
  },
  {
    q: "Do you handle both digital and physical work?",
    a: "Yes. Branding, signage, fabrication and software are all in-house, so nothing gets lost between vendors.",
  },
  {
    q: "What happens if the scope changes?",
    a: "We adjust the scope together before continuing. No silent overages, no unclear extensions.",
  },
  {
    q: "What do you need from me to get started?",
    a: "Clarity on goals, access to existing materials and a single point of contact. We structure the rest together.",
  },
];

export const featuredProject = {
  tag: "Full service",
  location: "Global Tech HQ",
  title: "One launch. Every surface, physical and digital.",
  excerpt:
    "LED lightboxes, architectural frosting, custom merchandise and a tailor-made digital check-in system — one holistic build for a headquarters opening.",
};

export const solutions = [
  {
    title: "Design & Brand",
    desc: "Branding and design that sharpens your identity and engages your audience.",
    features: [
      "Design & corporate rebranding",
      "Social media marketing & management",
      "Photography & high-res scanning",
      "Sport venue branding & consultancy",
      "Welding & fabrication",
      "Billboard & signage installation",
    ],
  },
  {
    title: "Premium Products",
    desc: "Physical products, from large-scale signs and billboards to bespoke merchandise and apparel.",
    features: [
      "Signs, banners & billboards",
      "LEDs & LED lightboxes",
      "Channel letters & vehicle/boat wraps",
      "Flyers, posters and books",
      "PVC ID/business cards & t-shirts",
      "WaveLight media displays",
    ],
  },
  {
    title: "Software",
    desc: "Engineering tailored to your business, from enterprise applications to custom builds.",
    features: ["Custom software solutions", "Web & mobile applications", "Enterprise systems"],
  },
];
