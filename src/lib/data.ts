// Steel Tech - Product Data & Company Constants

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  features?: string[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string; // Lucide icon name
  productCount: number;
}

// ─── Company Info ────────────────────────────────────────────
export const COMPANY = {
  name: "Steel Tech",
  tagline: "Commercial Kitchen Equipments & Fabrications",
  description:
    "Manufacturer of reliable commercial kitchen equipment and custom steel fabrications. Proudly serving restaurants, hotels, and catering businesses in Mangalore since 2018.",
  phone: "+91 7022656578",
  whatsapp: "917022656578",
  whatsappLink: "https://wa.me/917022656578",
  email: "info@steeltech.in",
  address: {
    line1: "Opp. Kannur English Medium School",
    line2: "Adyar Kannur",
    city: "Mangalore",
    pincode: "575007",
    state: "Karnataka",
    country: "India",
  },
  fullAddress:
    "Opp. Kannur English Medium School, Adyar Kannur, Mangalore - 575007",
  stats: {
    yearsExperience: 8,
    productsDelivered: 500,
    happyClients: 200,
    productRange: 20,
  },
} as const;

// ─── Categories ──────────────────────────────────────────────
export const CATEGORIES: Category[] = [
  {
    id: "grilling-roasting",
    name: "Grilling & Roasting",
    description:
      "Shawarma machines, Al Faham grills, Thandoor ovens, and Shawaya machines for professional kitchens.",
    icon: "Flame",
    productCount: 4,
  },
  {
    id: "display-counters",
    name: "Display Counters",
    description:
      "Hot cases, snack displays, chocolate counters, and bakery display units to showcase your products.",
    icon: "Store",
    productCount: 4,
  },
  {
    id: "tables-sinks",
    name: "Tables & Sinks",
    description:
      "Stainless steel work tables, double sinks, breading tables designed for heavy-duty commercial use.",
    icon: "LayoutGrid",
    productCount: 5,
  },
  {
    id: "cooking-equipment",
    name: "Cooking Equipment",
    description:
      "Multi-burner cooking ranges, GI gas stoves, and commercial-grade cooking solutions.",
    icon: "ChefHat",
    productCount: 4,
  },
  {
    id: "other-equipment",
    name: "Other Equipment",
    description:
      "Bain maries, deep fryers, steel racks, and specialized kitchen fabrication equipment.",
    icon: "Wrench",
    productCount: 3,
  },
];

// ─── Products ────────────────────────────────────────────────
export const PRODUCTS: Product[] = [
  // Grilling & Roasting
  {
    id: "shawarma-machine",
    name: "Shawarma Machine",
    category: "grilling-roasting",
    description:
      "Heavy-duty stainless steel shawarma machine with adjustable burners and rotating spit for consistent, even cooking.",
    features: ["Adjustable burners", "Rotating spit", "SS 304 body"],
  },
  {
    id: "shawaya-machine",
    name: "Shawaya Machine",
    category: "grilling-roasting",
    description:
      "Commercial-grade shawaya roasting machine with rotisserie system, ideal for whole chicken and large cuts.",
    features: ["Rotisserie system", "Multiple tiers", "Even heat distribution"],
  },
  {
    id: "al-faham-grill",
    name: "Al Faham Grill",
    category: "grilling-roasting",
    description:
      "Authentic charcoal-style Al Faham grill with wire mesh grating, perfect for grilled meats and seafood.",
    features: ["Charcoal-style cooking", "Wire mesh grating", "Heavy-duty build"],
  },
  {
    id: "thandoor-oven",
    name: "Thandoor Oven",
    category: "grilling-roasting",
    description:
      "Traditional Tandoor oven with stainless steel exterior, clay interior for authentic naan, kebabs, and tikkas.",
    features: ["Clay interior", "SS exterior", "High heat retention"],
  },

  // Display Counters
  {
    id: "snacks-hot-case",
    name: "Snacks Hot Case",
    category: "display-counters",
    description:
      "Illuminated hot display case with temperature control, keeps snacks warm and attractively displayed.",
    features: ["Temperature control", "LED lighting", "Glass display"],
  },
  {
    id: "snacks-display-case",
    name: "Snacks Display Case",
    category: "display-counters",
    description:
      "Multi-tier glass display case for bakery items and snacks with elegant showcase design.",
    features: ["Multi-tier shelving", "Glass panels", "Ambient lighting"],
  },
  {
    id: "chocolate-display-counter",
    name: "Chocolate Display Counter",
    category: "display-counters",
    description:
      "Refrigerated chocolate and confectionery display with precise temperature control and anti-fog glass.",
    features: ["Refrigerated", "Anti-fog glass", "Adjustable shelves"],
  },
  {
    id: "bakery-display-counter",
    name: "Bakery Display Counter",
    category: "display-counters",
    description:
      "Curved glass bakery display counter with interior lighting and multiple display tiers.",
    features: ["Curved glass front", "Interior lighting", "Multiple tiers"],
  },

  // Tables & Sinks
  {
    id: "steel-table",
    name: "Steel Table",
    category: "tables-sinks",
    description:
      "Heavy-gauge stainless steel work table with under-shelf, designed for demanding kitchen environments.",
    features: ["SS 304 grade", "Under-shelf storage", "Adjustable legs"],
  },
  {
    id: "double-sink",
    name: "Double Sink with Stand",
    category: "tables-sinks",
    description:
      "Freestanding double-bowl sink unit with drainboard and sturdy stand for commercial dishwashing.",
    features: ["Double bowl", "Drainboard", "Splash guard"],
  },
  {
    id: "working-table-sink",
    name: "Working Table with Sink",
    category: "tables-sinks",
    description:
      "Combination work table with integrated sink, providing prep and wash space in one efficient unit.",
    features: ["Integrated sink", "Backsplash", "Lower shelf"],
  },
  {
    id: "working-table-double-sink",
    name: "Working Table with Double Sink",
    category: "tables-sinks",
    description:
      "Extended work table with dual integrated sinks, ideal for large-scale food preparation areas.",
    features: ["Dual sinks", "Extended prep area", "Heavy-duty legs"],
  },
  {
    id: "breading-table",
    name: "Breading Table",
    category: "tables-sinks",
    description:
      "Specialized breading and prep table with containment edges and easy-clean surface for food coating.",
    features: ["Containment edges", "Easy-clean surface", "Ergonomic height"],
  },

  // Cooking Equipment
  {
    id: "cooking-range-2b",
    name: "Cooking Range - 2 Burner",
    category: "cooking-equipment",
    description:
      "Compact two-burner commercial cooking range with high-efficiency brass burners and sturdy frame.",
    features: ["2 burners", "Brass burner heads", "Powder-coated frame"],
  },
  {
    id: "cooking-range-multi",
    name: "Cooking Range - Multi Burner",
    category: "cooking-equipment",
    description:
      "Professional multi-burner cooking range for high-volume kitchens with individual burner control.",
    features: ["Multiple burners", "Individual control", "Heavy-duty grate"],
  },
  {
    id: "gi-gas-stove",
    name: "G I Gas Stove",
    category: "cooking-equipment",
    description:
      "Commercial-grade galvanized iron gas stove with high-output burner, suitable for large-vessel cooking.",
    features: ["High-output burner", "GI construction", "Large pan support"],
  },
  {
    id: "gi-gas-stove-2b",
    name: "G I Gas Stove - 2 Burner",
    category: "cooking-equipment",
    description:
      "Dual-burner GI gas stove with independent flame control, built for everyday commercial kitchen use.",
    features: ["Dual burner", "Independent control", "Robust frame"],
  },

  // Other Equipment
  {
    id: "bain-marie",
    name: "Bain Marie",
    category: "other-equipment",
    description:
      "Gas and electric bain marie for keeping food warm during service. Multiple compartments available.",
    features: ["Gas & electric", "Multiple pans", "Temperature control"],
  },
  {
    id: "deep-fryer",
    name: "Deep Fryer",
    category: "other-equipment",
    description:
      "Commercial deep fryer available in gas and electric models with temperature control and safety features.",
    features: ["Gas & electric models", "Thermostat control", "Safety features"],
  },
  {
    id: "steel-rack",
    name: "Steel Rack",
    category: "other-equipment",
    description:
      "Multi-tier stainless steel storage rack for kitchen organization. Various sizes available.",
    features: ["Multi-tier", "Adjustable shelves", "Corrosion resistant"],
  },
];

// ─── Helpers ─────────────────────────────────────────────────
export function getProductsByCategory(categoryId: string): Product[] {
  return PRODUCTS.filter((p) => p.category === categoryId);
}

export function getCategoryById(categoryId: string): Category | undefined {
  return CATEGORIES.find((c) => c.id === categoryId);
}

export function getWhatsAppLink(productName?: string): string {
  const message = productName
    ? `Hi, I'm interested in the ${productName} from Steel Tech. Can you provide more details and pricing?`
    : `Hi, I'm interested in Steel Tech's commercial kitchen equipment. Can you share more details?`;
  return `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;
}

// ─── Product Images ──────────────────────────────────────────
export const PRODUCT_IMAGES: Record<string, string> = {
  "shawarma-machine": "/products/shawarma-machine.png",
  "shawaya-machine": "/products/shawaya-machine.png",
  "al-faham-grill": "/products/alfaham-grill.png",
  "thandoor-oven": "/products/thandoor-oven.png",
  "snacks-hot-case": "/products/snacks-hotcase.png",
  "snacks-display-case": "/products/snacks-display.png",
  "chocolate-display-counter": "/products/chocolate-display-case.png",
  "bakery-display-counter": "/products/backery-display-case.png",
  "steel-table": "/products/steel-table.png",
  "double-sink": "/products/double-sink.png",
  "working-table-sink": "/products/working-table-1sink.png",
  "working-table-double-sink": "/products/working-table.png",
  "breading-table": "/products/breading table.png",
  "cooking-range-2b": "/products/cooking-range-2burner.png",
  "cooking-range-multi": "/products/cooking-range-3burner.png",
  "gi-gas-stove": "/products/GI-gas.png",
  "gi-gas-stove-2b": "/products/GI-gas-2stove.png",
  "bain-marie": "/products/bain-marie.png",
  "deep-fryer": "/products/deep-fryer.png",
  "steel-rack": "/products/steel-rack.png",
};
