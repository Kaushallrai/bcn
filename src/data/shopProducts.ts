export type ShopCategory =
  | "All"
  | "Publications"
  | "Apparel"
  | "Field Gear"
  | "Accessories";

export interface ShopProduct {
  id: string;
  slug: string;
  name: string;
  category: Exclude<ShopCategory, "All">;
  priceNpr: number;
  shortNote: string;
  description: string;
  conservationNote: string;
  specs: string[];
  sizes?: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const SHOP_CATEGORIES: ShopCategory[] = [
  "All",
  "Publications",
  "Apparel",
  "Field Gear",
  "Accessories",
];

/**
 * Verified Bird Conservation Nepal (BCN) merchandise catalogue
 * sourced from https://birdlifenepal.org/shop (prices in NPR).
 * Photography uses curated Unsplash placeholders until product studio photography is uploaded.
 */
export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: "bcn-birds-of-nepal-guide",
    slug: "birds-of-nepal-field-guide",
    name: "Birds of Nepal Field Guide",
    category: "Publications",
    priceNpr: 2500,
    shortNote: "Authoritative pocket field reference for Nepal's avifauna",
    description:
      "The essential field companion for identifying Nepal's resident and migratory bird species across lowland Terai wetlands, mid-hill forests, and high Himalayan ridges.",
    conservationNote:
      "Supports BCN's national bird monitoring and citizen-science publications.",
    specs: [
      "Illustrated colour plates & distribution maps",
      "Compact field-ready softcover binding",
      "Recommended by BCN ornithologists",
    ],
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Birds of Nepal printed field guide book",
    featured: true,
  },
  {
    id: "bcn-field-birding-jacket",
    slug: "field-birding-jacket",
    name: "Field Birding Jacket",
    category: "Apparel",
    priceNpr: 1600,
    shortNote: "Weather-ready outdoor layer for dawn trails and mist",
    description:
      "Designed for early-morning transects and cool mid-hill birding sessions. Lightweight, muted earth tones blend naturally into forest and wetland habitats.",
    conservationNote:
      "Proceeds fund field equipment for community conservation groups.",
    specs: [
      "Breathable wind-resistant outer shell",
      "Deep utility pockets for notebooks & optics cloth",
      "Embroidered Bird Conservation Nepal crest",
    ],
    sizes: ["S", "M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Earth-toned outdoor field birding jacket",
    featured: true,
  },
  {
    id: "bcn-bamboo-water-bottle",
    slug: "bamboo-stainless-steel-water-bottle",
    name: "Bamboo Stainless Steel Water Bottle (450 ml)",
    category: "Field Gear",
    priceNpr: 1300,
    shortNote: "Insulated 450 ml flask with natural bamboo exterior",
    description:
      "Double-walled stainless steel interior wrapped in sustainably sourced bamboo. Built to replace single-use plastics on birding trips and daily commutes.",
    conservationNote:
      "Directly backs plastic-free wetland clean-up campaigns across Nepal.",
    specs: [
      "450 ml capacity · double-wall insulation",
      "Food-grade stainless steel core with bamboo sleeve",
      "Leak-proof screw cap for trail packs",
    ],
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Minimal reusable insulated water bottle",
  },
  {
    id: "bcn-tote-protected-birds",
    slug: "tote-bag-protected-birds-of-nepal",
    name: "Tote Bag — Protected Birds of Nepal",
    category: "Accessories",
    priceNpr: 1200,
    shortNote: "Heavy cotton canvas featuring Nepal's 9 legally protected birds",
    description:
      "Structured everyday canvas tote illustrating the nine bird species legally protected under Nepal's National Parks and Wildlife Conservation Act.",
    conservationNote:
      "Raises awareness and funding for Nepal's 9 protected avian species.",
    specs: [
      "Heavyweight unbleached cotton canvas",
      "Reinforced shoulder straps for books & field gear",
      "Original BCN species illustration print",
    ],
    image:
      "https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Natural cotton canvas tote bag",
  },
  {
    id: "bcn-tote-threatened-birds",
    slug: "tote-bag-globally-threatened-birds",
    name: "Tote Bag — Globally Threatened Birds of Nepal",
    category: "Accessories",
    priceNpr: 1200,
    shortNote: "Natural canvas carryall highlighting threatened Himalayan species",
    description:
      "Durable cotton tote showcasing globally threatened bird species that rely on Nepal's forests, grasslands, and high-altitude wetlands.",
    conservationNote:
      "Supports habitat protection in Important Bird and Biodiversity Areas (IBAs).",
    specs: [
      "Heavyweight unbleached cotton canvas",
      "Gusseted base for daily carry",
      "Screen-printed conservation artwork",
    ],
    image:
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Minimal natural canvas conservation tote bag",
  },
  {
    id: "bcn-conservation-tshirt",
    slug: "bcn-conservation-t-shirt",
    name: "BCN Conservation T-Shirt",
    category: "Apparel",
    priceNpr: 800,
    shortNote: "Soft breathable cotton tee for field walks and everyday wear",
    description:
      "Classic relaxed-fit cotton tee produced for Bird Conservation Nepal supporters, volunteers, and citizen scientists participating in nationwide bird counts.",
    conservationNote:
      "Helps fund youth birding workshops and Chhimeki Chara outreach.",
    specs: [
      "100% combed breathable cotton",
      "Pre-shrunk unisex fit",
      "Water-based conservation print",
    ],
    sizes: ["S", "M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Minimal cotton conservation t-shirt",
  },
  {
    id: "bcn-field-birding-hat",
    slug: "field-birding-hat",
    name: "Field Birding Hat",
    category: "Apparel",
    priceNpr: 800,
    shortNote: "Sun-shielding field cap built for open grasslands and wetlands",
    description:
      "Low-profile cotton field hat that cuts glare while glassing with binoculars across Koshi Tappu, Chitwan, and Shuklaphanta wetlands.",
    conservationNote:
      "Supports field surveys across Nepal's Terai grasslands and wetlands.",
    specs: [
      "Washed cotton twill with breathable eyelets",
      "Curved glare-reducing brim",
      "Adjustable strap · one size fits most",
    ],
    image:
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Minimal field birding cap",
  },
  {
    id: "bcn-spiny-babbler-cup",
    slug: "spiny-babbler-ceramic-cup",
    name: "Spiny Babbler Ceramic Cup",
    category: "Field Gear",
    priceNpr: 400,
    shortNote: "Stoneware mug celebrating Nepal's only endemic bird (काँडे भ्याकुर)",
    description:
      "Everyday ceramic mug honouring the Spiny Babbler (Turdoides nipalensis / काँडे भ्याकुर), Nepal's sole endemic bird species found across mid-hill scrublands.",
    conservationNote:
      "Supports endemic species monitoring and community conservation education.",
    specs: [
      "Glazed ceramic stoneware",
      "Dishwasher and microwave safe",
      "Features Spiny Babbler conservation motif",
    ],
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Minimal ceramic coffee and tea cup",
  },
  {
    id: "bcn-enamel-pin-badges",
    slug: "bcn-enamel-pin-badges",
    name: "BCN Enamel Pin Badges",
    category: "Accessories",
    priceNpr: 200,
    shortNote: "Collectible metal lapel pins for packs, hats, and field jackets",
    description:
      "Fine-detailed conservation pin badges celebrating Nepal's flagship birds. Clip one to your binocular strap, daypack, or jacket lapel.",
    conservationNote:
      "Every pin contributes directly to BCN's grassroots conservation fund.",
    specs: [
      "Hard enamel finish with metal clutch backing",
      "Compact 28 mm collector size",
      "Presented on recycled paper backing card",
    ],
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Minimal collectible metal pin badge",
  },
];

export function formatNprDigits(amount: number): string {
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? "-" : "";
  const digits = String(Math.abs(rounded));
  return `${sign}${digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

export function formatNpr(amount: number): string {
  return `NPR ${formatNprDigits(amount)}`;
}
