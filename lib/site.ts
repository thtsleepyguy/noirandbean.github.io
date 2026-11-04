export const site = {
  name: "SmileCraft Dental Studio",
  shortName: "SmileCraft",
  location: "California, United States",
  description:
    "A private dental studio in California, built around careful work, calm rooms, and time to talk.",
} as const;

export type NavItem = {
  label: string;
  href: string;
  id: string;
};

export const navItems: NavItem[] = [
  { label: "Services", href: "#services", id: "services" },
  { label: "The studio", href: "#studio", id: "studio" },
  { label: "Clinicians", href: "#clinicians", id: "clinicians" },
  { label: "Results", href: "#results", id: "results" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export type Service = {
  number: string;
  title: string;
  summary: string;
};

export const services: Service[] = [
  {
    number: "01",
    title: "Preventive care",
    summary:
      "Examinations, hygiene visits, and the quiet upkeep of a healthy mouth.",
  },
  {
    number: "02",
    title: "Restorative care",
    summary:
      "Fillings, crowns, and repairs that preserve as much natural tooth as possible.",
  },
  {
    number: "03",
    title: "Porcelain veneers",
    summary:
      "Hand-finished ceramic work for shape and proportion, planned around the face.",
  },
  {
    number: "04",
    title: "Professional whitening",
    summary: "Supervised whitening with a shade review before and after.",
  },
  {
    number: "05",
    title: "Dental implants",
    summary:
      "A considered replacement plan, from first assessment to final restoration.",
  },
  {
    number: "06",
    title: "Clear aligner therapy",
    summary: "A staged plan with clear trays, reviewed at agreed checkpoints.",
  },
];

export type Principle = {
  title: string;
  body: string;
};

export const principles: Principle[] = [
  {
    title: "Time",
    body: "Appointments are built around the conversation, not the clock.",
  },
  {
    title: "Clarity",
    body: "You see the plan, and what it involves, before treatment begins.",
  },
  {
    title: "Calm",
    body: "A quiet room, an unhurried pace, and no pressure to decide on the spot.",
  },
];

export type Clinician = {
  name: string;
  focus: string;
  image: string;
  alt: string;
  aspect: string;
  offset: string;
};

export const clinicians: Clinician[] = [
  {
    name: "Dr. Mara Ellison",
    focus: "General and restorative care",
    image: "/images/clinician-1.webp",
    alt: "Portrait of a clinician in dark scrubs, used as sample profile photography.",
    aspect: "aspect-[4/5]",
    offset: "md:mt-0",
  },
  {
    name: "Dr. Theo Nakamura",
    focus: "Preventive and restorative planning",
    image: "/images/clinician-2.webp",
    alt: "Portrait of a clinician in blue scrubs, used as sample profile photography.",
    aspect: "aspect-[3/4]",
    offset: "md:mt-14",
  },
  {
    name: "Dr. Adrian Reyes",
    focus: "Cosmetic and aligner planning",
    image: "/images/clinician-3.webp",
    alt: "Portrait of a smiling clinician in a treatment room, used as sample profile photography.",
    aspect: "aspect-[4/5]",
    offset: "md:mt-28",
  },
];

export type ProcessStep = {
  number: string;
  title: string;
  body: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Send a request",
    body: "Tell us what you need and when you would prefer to be seen.",
  },
  {
    number: "02",
    title: "The studio replies",
    body: "We confirm a time and explain what the first visit involves.",
  },
  {
    number: "03",
    title: "Meet the clinician",
    body: "Your first appointment is a consultation, with time for questions before any treatment.",
  },
];

export type ContactDetail = {
  label: string;
  value: string;
  pending: boolean;
};

export const contactDetails: ContactDetail[] = [
  { label: "Location", value: "California, United States", pending: false },
  { label: "Studio address", value: "To be confirmed", pending: true },
  { label: "Telephone", value: "To be confirmed", pending: true },
  { label: "Email", value: "To be confirmed", pending: true },
  { label: "Opening hours", value: "To be confirmed", pending: true },
];

export type PhotoCredit = {
  author: string;
  href: string;
};

export const photoCredits: PhotoCredit[] = [
  {
    author: "Alexander Krivitskiy",
    href: "https://www.pexels.com/photo/18890524/",
  },
  {
    author: "cottonbro studio",
    href: "https://www.pexels.com/photo/6502543/",
  },
  {
    author: "Pavel Danilyuk",
    href: "https://www.pexels.com/photo/6812461/",
  },
  {
    author: "Manuel Toledo",
    href: "https://www.pexels.com/photo/31043312/",
  },
  {
    author: "Daniil Kondrashin",
    href: "https://www.pexels.com/photo/32205053/",
  },
  {
    author: "kaboompics",
    href: "https://www.pexels.com/photo/6627836/",
  },
  {
    author: "Faisal Ghaffar",
    href: "https://www.pexels.com/photo/28110692/",
  },
];
