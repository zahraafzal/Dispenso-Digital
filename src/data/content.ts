import {
  Eye,
  Globe,
  Layers,
  ShieldCheck,
  Target,
  Zap,
  type LucideIcon,
  ShoppingCart,
  PackageOpen,
  Plane,
  Truck,
  Search,
  Monitor,
} from "lucide-react";

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact Us" },
] as const;

const photo = (id: string): string =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;

export const STUDIO_PHOTOS = {
  aboutHero: {
    url: photo("1497215728101-856f4ea42174"),
    alt: "Bright modern office interior with plants and a laptop workspace",
  },
  aboutStory: {
    url: photo("1497366216548-37526070297c"),
    alt: "Modern architectural studio and workspace",
  },
  aboutTeam: {
    url: photo("1519389950473-47ba0277781c"),
    alt: "Team members working together over laptops at a shared table",
  },
  servicesHero: {
    url: photo("1499750310107-5fef28a66643"),
    alt: "Workspace desk with a laptop, notebook and coffee",
  },
  contactHero: {
    url: photo("1522202176988-66273c2fd55f"),
    alt: "Two colleagues discussing a project over laptops",
  },
  contactStudio: {
    url: photo("1552664730-d307ca884978"),
    alt: "Team planning a project with sticky notes in a meeting",
  },
  whyTall: {
    url: photo("1512941937669-90a1b58e7e9c"),
    alt: "Smartphone showing colourful mobile app icons",
  },
  ctaTeam: {
    url: photo("1522071820081-009f0129c71c"),
    alt: "",
  },
};

export interface Service {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
  deliverables: string[];
}

export const SERVICES: Service[] = [
  {
    id: "ecommerce-solutions",
    number: "01",
    title: "E-Commerce Solutions",
    shortDesc: "Run and grow your online store with ease.",
    fullDesc:
      "We help you set up, run, and grow an online business, from product sourcing to order fulfilment.",
    icon: ShoppingCart,
    image: photo("1556742049-0cfed4f6a45d"),
    imageAlt: "Online shopping on a laptop",
    deliverables: [
      "Store setup & product listing",
      "Order management & fulfilment",
      "Growth & sales support",
    ],
  },
  {
    id: "import-services",
    number: "02",
    title: "Import Services",
    shortDesc: "Source from overseas suppliers, hassle free.",
    fullDesc:
      "We find reliable overseas suppliers and handle the full import process for you.",
    icon: PackageOpen,
    image: photo("1494412574643-ff11b0a5c1c3"),
    imageAlt: "Cargo containers at a port",
    deliverables: [
      "Supplier sourcing abroad",
      "Import paperwork & customs",
      "Door-to-door delivery",
    ],
  },
  {
    id: "export-services",
    number: "03",
    title: "Export Services",
    shortDesc: "Take your products to new markets.",
    fullDesc:
      "We coordinate shipments and give trade support so you can sell in new international markets.",
    icon: Plane,
    image: photo("1436491865332-7a61a109cc05"),
    imageAlt: "Cargo plane being loaded",
    deliverables: [
      "Market entry support",
      "Export documents",
      "Shipment coordination",
    ],
  },
  {
    id: "logistics-shipping",
    number: "04",
    title: "Logistics & Shipping",
    shortDesc: "Move your goods safely and on time.",
    fullDesc:
      "We arrange the movement of your goods with simple, reliable supply-chain solutions.",
    icon: Truck,
    image: photo("1586528116311-ad8dd3c8310d"),
    imageAlt: "Warehouse with stacked boxes",
    deliverables: ["Freight booking", "Warehousing", "Tracking & delivery"],
  },
  {
    id: "buyer-sourcing",
    number: "05",
    title: "Buyer & Sourcing Support",
    shortDesc: "The right suppliers at the right price.",
    fullDesc:
      "We find suitable suppliers, compare options, and make purchasing simple for you.",
    icon: Search,
    image: photo("1521791136064-7986c2920216"),
    imageAlt: "Business handshake meeting",
    deliverables: [
      "Supplier research",
      "Price & quality comparison",
      "Purchase support",
    ],
  },
  {
    id: "web-development",
    number: "06",
    title: "Web Development",
    shortDesc: "Websites that grow your brand online.",
    fullDesc:
      "We build fast, responsive websites and digital solutions that help your brand grow online.",
    icon: Monitor,
    image: photo("1498050108023-c5249f4df085"),
    imageAlt: "Developer coding a website on a laptop",
    deliverables: [
      "Responsive websites",
      "Online store builds",
      "Speed & SEO basics",
    ],
  },
];

export const GENERAL_SERVICE = "Not sure yet";

export const SERVICE_OPTIONS: string[] = [
  ...SERVICES.map((service) => service.title),
  GENERAL_SERVICE,
];

export interface ProcessStep {
  step: string;
  label: string;
  title: string;
  summary: string;
  outputs: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    label: "Consult",
    title: "Understand Your Needs",
    summary:
      "We talk about your product, budget, and target market so the plan fits your business from day one.",
    outputs: [
      "Free consultation call",
      "Needs & budget review",
      "Clear action plan",
    ],
  },
  {
    step: "02",
    label: "Source",
    title: "Find the Right Suppliers",
    summary:
      "We research and compare trusted suppliers, then share the best options on price and quality.",
    outputs: [
      "Supplier shortlist",
      "Price & quality comparison",
      "Sample arrangement",
    ],
  },
  {
    step: "03",
    label: "Ship",
    title: "Import, Export & Shipping",
    summary:
      "We handle the paperwork, customs, and freight so your goods move safely and on time.",
    outputs: [
      "Customs & documents",
      "Freight booking",
      "Live shipment tracking",
    ],
  },
  {
    step: "04",
    label: "Grow",
    title: "Sell & Grow Online",
    summary:
      "We help you list, sell, and deliver online with a fast website and smooth order fulfilment.",
    outputs: [
      "Online store setup",
      "Order fulfilment",
      "Ongoing growth support",
    ],
  },
];

export interface Feature {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export const WHY_CHOOSE_US: Feature[] = [
  {
    icon: Globe,
    title: "Global Supplier Network",
    desc: "We work with trusted suppliers and partners across many countries.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Reliable Shipping",
    desc: "Your goods are tracked and handled with care from pickup to delivery.",
  },
  {
    icon: Zap,
    title: "Fast, Simple Process",
    desc: "One team handles sourcing, shipping, and selling, so you save time.",
  },
  {
    icon: Layers,
    title: "Clear & Honest Communication",
    desc: "Direct updates on email and WhatsApp, with no hidden costs.",
  },
];

export const MISSION = {
  title: "Make Global Trade Simple",
  body: "To help businesses source, ship, and sell products worldwide with one reliable team.",
  icon: Target,
};

export const VISION = {
  title: "Be a Trusted Trade Partner for Growing Businesses",
  body: "To set a high standard for honest, fast, and dependable service in every deal.",
  icon: Eye,
};

export const ABOUT_STORY: string[] = [
  "Dispenso Digital helps businesses with e-commerce, import, export, logistics, sourcing, and web development, all under one roof.",
  "Instead of dealing with many different companies, you work with one team that finds suppliers, moves your goods, and helps you sell online.",
  "Communication stays direct. Progress updates come through email and WhatsApp, and every engagement starts with a clear scope so you know what is being delivered.",
];
