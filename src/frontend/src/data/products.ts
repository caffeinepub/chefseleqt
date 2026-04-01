export type Category = "cutlery" | "crockery" | "kitchen-tools" | "serveware";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
  rating: number;
  reviewCount: number;
  badge?: string;
  description: string;
  features: string[];
  inStock: boolean;
}

export const categoryConfig: Record<
  Category,
  {
    label: string;
    color1: string;
    color2: string;
    pastel: string;
    image: string;
    tagline: string;
  }
> = {
  cutlery: {
    label: "Cutlery",
    color1: "#8B1A1A",
    color2: "#1a1a1a",
    pastel: "#FBE8E8",
    image: "/assets/generated/category-cutlery.dim_400x400.jpg",
    tagline: "Precision-crafted for every table",
  },
  crockery: {
    label: "Crockery",
    color1: "#6E8FA4",
    color2: "#ffffff",
    pastel: "#E8F0F5",
    image: "/assets/generated/category-crockery.dim_400x400.jpg",
    tagline: "Timeless porcelain for discerning hosts",
  },
  "kitchen-tools": {
    label: "Kitchen Tools",
    color1: "#D98B5B",
    color2: "#FFF8F0",
    pastel: "#FDF0E6",
    image: "/assets/generated/category-kitchen-tools.dim_400x400.jpg",
    tagline: "Tools that inspire culinary creativity",
  },
  serveware: {
    label: "Serveware",
    color1: "#8B7BA8",
    color2: "#FAF5FF",
    pastel: "#F0EBF8",
    image: "/assets/generated/category-serveware.dim_400x400.jpg",
    tagline: "Present every dish with elegance",
  },
};

export const products: Product[] = [
  {
    id: "c1",
    name: "Heritage Silver Cutlery Set",
    price: 7499,
    category: "cutlery",
    image: "/assets/generated/product-cutlery-1.dim_500x500.jpg",
    rating: 4.9,
    reviewCount: 124,
    badge: "Bestseller",
    description:
      "Elevate your dining experience with our Heritage Silver Cutlery Set. Crafted from premium 18/10 stainless steel with mirror-polished finish, this 24-piece set is designed to complement any table setting with timeless elegance.",
    features: [
      "18/10 stainless steel",
      "Mirror polished finish",
      "24-piece complete set",
      "Dishwasher safe",
      "Includes storage case",
    ],
    inStock: true,
  },
  {
    id: "c2",
    name: "Executive Steak Knife Collection",
    price: 9999,
    category: "cutlery",
    image: "/assets/generated/product-cutlery-1.dim_500x500.jpg",
    rating: 4.8,
    reviewCount: 87,
    badge: "New",
    description:
      "Our Executive Steak Knife Collection features precision-honed blades with full-tang construction and riveted handles. Each knife delivers a perfectly balanced cut every time.",
    features: [
      "Full-tang construction",
      "Precision-honed blades",
      "Riveted ergonomic handles",
      "Set of 6",
      "Premium gift packaging",
    ],
    inStock: true,
  },
  {
    id: "c3",
    name: "Everyday Elegance 16-Piece Set",
    price: 5499,
    category: "cutlery",
    image: "/assets/generated/product-cutlery-1.dim_500x500.jpg",
    rating: 4.7,
    reviewCount: 203,
    description:
      "Beautiful enough for guests, durable enough for daily use. This 16-piece set brings refinement to everyday meals without compromise.",
    features: [
      "16-piece service for 4",
      "Satin finish",
      "Corrosion resistant",
      "Dishwasher safe",
      "Stackable storage",
    ],
    inStock: true,
  },
  {
    id: "c4",
    name: "Gold Accent Dessert Set",
    price: 6499,
    category: "cutlery",
    image: "/assets/generated/product-cutlery-1.dim_500x500.jpg",
    rating: 4.6,
    reviewCount: 56,
    badge: "Limited",
    description:
      "A statement piece for your dessert table. Gold-plated tips add a touch of luxury to this 12-piece dessert cutlery set.",
    features: [
      "Gold-plated accents",
      "12-piece set",
      "Food-grade coating",
      "Hand wash recommended",
      "Velvet presentation box",
    ],
    inStock: true,
  },
  {
    id: "cr1",
    name: "Blanc Porcelain Dinner Set",
    price: 12199,
    category: "crockery",
    image: "/assets/generated/product-crockery-1.dim_500x500.jpg",
    rating: 4.9,
    reviewCount: 189,
    badge: "Bestseller",
    description:
      "Our signature Blanc collection reimagines classic white porcelain with subtle texture and a silk-matte glaze. A 20-piece set that becomes the canvas for every culinary creation.",
    features: [
      "Fine bone china",
      "Silk-matte glaze",
      "20-piece service for 4",
      "Microwave & oven safe",
      "Stackable design",
    ],
    inStock: true,
  },
  {
    id: "cr2",
    name: "Gold Rim Side Plate Collection",
    price: 6499,
    category: "crockery",
    image: "/assets/generated/product-crockery-1.dim_500x500.jpg",
    rating: 4.7,
    reviewCount: 94,
    badge: "New",
    description:
      "Timeless white porcelain adorned with a hand-painted 22k gold rim. These side plates add sophistication to any dining occasion.",
    features: [
      "22k gold rim",
      "Hand-painted detail",
      "Set of 6",
      "Fine bone china",
      "Gift ready packaging",
    ],
    inStock: true,
  },
  {
    id: "cr3",
    name: "Artisan Bowl Collection",
    price: 7999,
    category: "crockery",
    image: "/assets/generated/product-crockery-1.dim_500x500.jpg",
    rating: 4.8,
    reviewCount: 147,
    description:
      "Handcrafted in small batches, each bowl features a unique reactive glaze that makes every piece one-of-a-kind.",
    features: [
      "Reactive glaze finish",
      "Set of 4",
      "Each piece unique",
      "Lead-free materials",
      "Microwave safe",
    ],
    inStock: true,
  },
  {
    id: "cr4",
    name: "Coupe Pasta Bowl Set",
    price: 5699,
    category: "crockery",
    image: "/assets/generated/product-crockery-1.dim_500x500.jpg",
    rating: 4.6,
    reviewCount: 73,
    description:
      "Wide, rimless coupe bowls in premium stoneware perfect for pasta, salads, and hearty soups.",
    features: [
      "Premium stoneware",
      "Set of 4",
      "Wide coupe design",
      "Dishwasher & microwave safe",
      "Chip resistant",
    ],
    inStock: true,
  },
  {
    id: "kt1",
    name: "Pro Chef Spatula Set",
    price: 4599,
    category: "kitchen-tools",
    image: "/assets/generated/product-tools-1.dim_500x500.jpg",
    rating: 4.8,
    reviewCount: 211,
    badge: "Bestseller",
    description:
      "Restaurant-grade silicone spatulas designed for precision cooking. Heat-resistant up to 480°F with ergonomic non-slip handles.",
    features: [
      "Heat resistant to 480°F",
      "BPA-free silicone",
      "Non-slip handles",
      "Set of 5",
      "Dishwasher safe",
    ],
    inStock: true,
  },
  {
    id: "kt2",
    name: "Silicone Whisk Collection",
    price: 3499,
    category: "kitchen-tools",
    image: "/assets/generated/product-tools-1.dim_500x500.jpg",
    rating: 4.7,
    reviewCount: 98,
    badge: "New",
    description:
      "Three perfectly sized whisks for every kitchen task. Premium silicone-coated wires protect your cookware while you work.",
    features: [
      "3 sizes included",
      "Silicone-coated wires",
      "Stainless steel core",
      "Non-scratch design",
      "Hanging loop",
    ],
    inStock: true,
  },
  {
    id: "kt3",
    name: "Bamboo Utensil Set",
    price: 3199,
    category: "kitchen-tools",
    image: "/assets/generated/product-tools-1.dim_500x500.jpg",
    rating: 4.6,
    reviewCount: 167,
    description:
      "Sustainably sourced bamboo kitchen utensils that are naturally antibacterial and gentle on cookware.",
    features: [
      "Sustainably sourced bamboo",
      "Naturally antibacterial",
      "Non-scratch surface",
      "Set of 6",
      "Utensil holder included",
    ],
    inStock: true,
  },
  {
    id: "kt4",
    name: "Precision Measuring Set",
    price: 3999,
    category: "kitchen-tools",
    image: "/assets/generated/product-tools-1.dim_500x500.jpg",
    rating: 4.9,
    reviewCount: 82,
    badge: "New",
    description:
      "Baking and cooking become exact with our premium stainless steel measuring cups and spoons. Laser-etched markings never fade.",
    features: [
      "Stainless steel construction",
      "Laser-etched markings",
      "Cups and spoons included",
      "Magnetic stacking",
      "Professional grade",
    ],
    inStock: true,
  },
  {
    id: "sw1",
    name: "Marble Serving Board",
    price: 9699,
    category: "serveware",
    image: "/assets/generated/category-serveware.dim_400x400.jpg",
    rating: 4.8,
    reviewCount: 103,
    badge: "Bestseller",
    description:
      "A genuine white Carrara marble serving board with natural veining — every piece is unique. Handles crafted from solid acacia wood.",
    features: [
      "Genuine Carrara marble",
      "Acacia wood handles",
      "Each piece unique",
      "14 x 8 inch surface",
      "Non-slip feet",
    ],
    inStock: true,
  },
  {
    id: "sw2",
    name: "Crystal Glass Salad Bowl",
    price: 7399,
    category: "serveware",
    image: "/assets/generated/category-serveware.dim_400x400.jpg",
    rating: 4.7,
    reviewCount: 67,
    badge: "New",
    description:
      "Hand-blown lead-free crystal salad bowl with a subtle faceted exterior that catches light beautifully.",
    features: [
      "Hand-blown lead-free crystal",
      "Faceted exterior",
      "4-quart capacity",
      "Dishwasher safe",
      "Salad servers included",
    ],
    inStock: true,
  },
  {
    id: "sw3",
    name: "Tiered Cake Stand",
    price: 5999,
    category: "serveware",
    image: "/assets/generated/category-serveware.dim_400x400.jpg",
    rating: 4.9,
    reviewCount: 142,
    badge: "Bestseller",
    description:
      "A classic three-tiered cake stand in fine porcelain with a lattice pattern and pearl-white glaze.",
    features: [
      "Fine porcelain",
      "3-tier design",
      "Detachable tiers",
      "Pearl-white glaze",
      "Doubles as afternoon tea stand",
    ],
    inStock: true,
  },
  {
    id: "sw4",
    name: "Oval Platter Collection",
    price: 8199,
    category: "serveware",
    image: "/assets/generated/category-serveware.dim_400x400.jpg",
    rating: 4.6,
    reviewCount: 55,
    description:
      "Large oval serving platters in reactive-glazed stoneware. The organic color variations make these platters a conversation starter.",
    features: [
      "Reactive glaze finish",
      "Set of 2 sizes",
      "Microwave & oven safe",
      "Chip resistant edges",
      "Dishwasher safe",
    ],
    inStock: true,
  },
];
