import { assetPath } from "@/lib/asset-path";
export const site = {
  name: "NOIR & BEAN",
  tagline: "Slow Mornings. Exceptional Coffee.",
  description:
    "A specialty coffee shop and artisan café demo: slow mornings, carefully sourced coffee, and a room worth staying in.",
  location: "Location to be confirmed",
  email: "hello@noirandbean.example",
  demoNotice:
    "NOIR & BEAN is a fictional demo brand. Copy, sample prices, and location details are placeholders.",
} as const;

export type NavItem = {
  label: string;
  href: string;
  id: string;
};

export const navItems: NavItem[] = [
  { label: "Story", href: "#story", id: "story" },
  { label: "Menu", href: "#menu", id: "menu" },
  { label: "Signatures", href: "#signatures", id: "signatures" },
  { label: "The room", href: "#gallery", id: "gallery" },
  { label: "Visit", href: "#visit", id: "visit" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export type MenuItem = {
  name: string;
  description: string;
  price: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  note: string;
  image: {
    src: string;
    alt: string;
  };
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "espresso",
    label: "Espresso",
    note: "Short, concentrated, and pulled to order.",
    image: {
      src: assetPath("/images/noir/menu-espresso.jpg"),
      alt: "A dark espresso in a black ceramic cup against a shadowed table",
    },
    items: [
      {
        name: "Classic Espresso",
        description: "A single-origin shot with cocoa and dried fig.",
        price: "3.50",
      },
      {
        name: "Vanilla Bean Flat White",
        description: "Ristretto, whole milk, and real vanilla bean.",
        price: "5.25",
      },
      {
        name: "Cortado",
        description: "Equal parts espresso and steamed milk.",
        price: "4.25",
      },
      {
        name: "Filter of the Day",
        description: "A rotating pour-over, brewed by the cup.",
        price: "4.50",
      },
    ],
  },
  {
    id: "signature",
    label: "Signature Drinks",
    note: "House recipes, built around the coffee rather than over it.",
    image: {
      src: assetPath("/images/noir/menu-signature.jpg"),
      alt: "A latte in a white cup on a dark café table beside a small plant",
    },
    items: [
      {
        name: "Honey Oat Latte",
        description: "Double espresso, wildflower honey, steamed oat milk.",
        price: "5.75",
      },
      {
        name: "Brown Butter Cold Brew",
        description: "Eighteen-hour cold brew, brown butter syrup, sea salt.",
        price: "6.00",
      },
      {
        name: "Maple Sea Salt Latte",
        description: "Espresso, maple, a pinch of flaked salt.",
        price: "6.25",
      },
      {
        name: "Rose Cardamom Mocha",
        description: "Dark chocolate, cardamom, a whisper of rose.",
        price: "6.50",
      },
    ],
  },
  {
    id: "cold",
    label: "Cold Brew",
    note: "Steeped slowly, served over a single clear cube.",
    image: {
      src: assetPath("/images/noir/menu-cold.jpg"),
      alt: "An iced latte layered in a tall glass on a wooden table",
    },
    items: [
      {
        name: "Slow-Drip Cold Brew",
        description: "Eighteen hours, served black.",
        price: "5.50",
      },
      {
        name: "Orange Blossom Cold Brew",
        description: "Cold brew, orange blossom, a little cream.",
        price: "6.00",
      },
      {
        name: "Nitro Cold Brew",
        description: "Nitro-poured for a soft, stout-like head.",
        price: "5.75",
      },
      {
        name: "Cold Brew Tonic",
        description: "Cold brew, tonic, grapefruit peel.",
        price: "6.25",
      },
    ],
  },
  {
    id: "matcha",
    label: "Matcha & Tea",
    note: "Whisked to order, never pre-sweetened.",
    image: {
      src: assetPath("/images/noir/menu-matcha.jpg"),
      alt: "A ceremonial matcha latte with fine latte art in a wide cup",
    },
    items: [
      {
        name: "Ceremonial Matcha",
        description: "Stone-ground first harvest, whisked with hot water.",
        price: "5.50",
      },
      {
        name: "Hojicha Oat Latte",
        description: "Roasted green tea, oat milk, a touch of honey.",
        price: "5.75",
      },
      {
        name: "Genmaicha",
        description: "Green tea and toasted rice, brewed loose.",
        price: "4.50",
      },
      {
        name: "Jasmine Silver Needle",
        description: "White tea scented with fresh jasmine.",
        price: "4.75",
      },
    ],
  },
  {
    id: "pastries",
    label: "Pastries",
    note: "Baked each morning in small batches. Until they run out.",
    image: {
      src: assetPath("/images/noir/menu-pastry.jpg"),
      alt: "A golden almond croissant on a dark surface with a light dusting of sugar",
    },
    items: [
      {
        name: "Almond Croissant",
        description: "Twice-baked, frangipane, toasted almonds.",
        price: "4.75",
      },
      {
        name: "Brown Butter Financier",
        description: "Almond, brown butter, a crisp edge.",
        price: "4.25",
      },
      {
        name: "Cardamom Bun",
        description: "Laminated dough, cardamom sugar, pearl salt.",
        price: "4.50",
      },
      {
        name: "Olive Oil Citrus Cake",
        description: "Whole lemon, olive oil, a little sea salt.",
        price: "5.00",
      },
    ],
  },
];

export type SignatureDrink = {
  id: string;
  label: string;
  name: string;
  description: string;
  notes: string;
  image: {
    src: string;
    alt: string;
  };
};

export const signatureDrinks: SignatureDrink[] = [
  {
    id: "honey-oat",
    label: "The house pour",
    name: "Honey Oat Latte",
    description:
      "A double shot, wildflower honey, and oat milk steamed until it folds into the coffee.",
    notes: "Toasted oat · Wildflower · Cocoa",
    image: {
      src: assetPath("/images/noir/drink-honey.jpg"),
      alt: "A honey oat latte with a fine leaf of latte art, seen from above on dark wood",
    },
  },
  {
    id: "brown-butter",
    label: "The slow steep",
    name: "Brown Butter Cold Brew",
    description:
      "Eighteen hours of cold extraction, finished with brown butter syrup and a pinch of flaked sea salt.",
    notes: "Caramel · Salted butter · Fig",
    image: {
      src: assetPath("/images/noir/drink-cold.jpg"),
      alt: "A tall iced coffee drink with a straw on a dark café counter",
    },
  },
  {
    id: "vanilla-flat",
    label: "The quiet classic",
    name: "Vanilla Bean Flat White",
    description:
      "Ristretto and whole milk, poured thin over a split vanilla bean. Nothing else needs to happen.",
    notes: "Vanilla · Cream · Almond",
    image: {
      src: assetPath("/images/noir/drink-flat.jpg"),
      alt: "A flat white in a dark ceramic cup with a rosetta of milk foam",
    },
  },
];

export type GalleryFrame = {
  src: string;
  alt: string;
  caption: string;
  ratio: "portrait" | "square" | "landscape";
  offset: "up" | "down" | "none";
};

export const galleryFrames: GalleryFrame[] = [
  {
    src: assetPath("/images/noir/story-room.jpg"),
    alt: "A café table with a French press and cups beside a rain-flecked greenhouse window",
    caption: "The window table, after the morning rush",
    ratio: "portrait",
    offset: "none",
  },
  {
    src: assetPath("/images/noir/gallery-counter.jpg"),
    alt: "A warm café interior with a large illuminated CAFE sign and low hanging lights",
    caption: "The long counter",
    ratio: "portrait",
    offset: "down",
  },
  {
    src: assetPath("/images/noir/pour.jpg"),
    alt: "Two espresso portafilters filled with coffee beside a cup of beans",
    caption: "Dosing the second shot",
    ratio: "square",
    offset: "up",
  },
  {
    src: assetPath("/images/noir/gallery-pastry.jpg"),
    alt: "A bakery display case filled with breads and pastries in a café",
    caption: "The morning bake",
    ratio: "portrait",
    offset: "none",
  },
  {
    src: assetPath("/images/noir/gallery-interior.jpg"),
    alt: "A dark, light-filled café interior with long wooden tables and people working",
    caption: "The room at eleven",
    ratio: "landscape",
    offset: "down",
  },
  {
    src: assetPath("/images/noir/gallery-table.jpg"),
    alt: "A latte on a wooden café table with a person softly blurred behind it",
    caption: "A table for one",
    ratio: "portrait",
    offset: "up",
  },
  {
    src: assetPath("/images/noir/texture-beans.jpg"),
    alt: "A close view of dark roasted coffee beans filling the frame",
    caption: "This week's roast",
    ratio: "square",
    offset: "none",
  },
];

export type PlaceholderDetail = {
  label: string;
  value: string;
  pending: boolean;
};

export const visitDetails: PlaceholderDetail[] = [
  { label: "Address", value: "Address to be confirmed", pending: true },
  {
    label: "Opening hours",
    value: "Opening hours to be confirmed",
    pending: true,
  },
  { label: "Telephone", value: "Phone to be confirmed", pending: true },
  { label: "Email", value: site.email, pending: true },
];

export const photographyCredit = {
  label: "Photography via Unsplash",
  href: "https://unsplash.com",
} as const;
