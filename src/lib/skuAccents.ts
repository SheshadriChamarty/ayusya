/**
 * Per-product accent colour, glyph shape and catalogue family.
 *
 * This is the single place per-SKU presentation metadata lives. It sits beside
 * productData.ts rather than inside it deliberately: the catalogue copy (names,
 * benefits, usage, shelf life) is frozen content, while accent/glyph/family are
 * presentation decisions that will keep changing as the design does. Keeping them
 * apart means a design change never touches the file holding the product claims.
 *
 * Guidelines §3: every accent is the real colour of the ingredient, never an
 * arbitrary brand hue. Keyed by exact product name from productData.ts.
 */

export type GlyphShape =
  | "leaf"
  | "chilli"
  | "round"
  | "root"
  | "bulb"
  | "citrus"
  | "tropical"
  | "gourd";

/**
 * Catalogue family. This is what /products filters on, and what chapter ⑦
 * groups by. Explicit per SKU so a rename or new product cannot silently fall
 * into the wrong filter.
 */
export type ProductFamily =
  | "superfood"
  | "riceMix"
  | "wellnessTea"
  | "spice"
  | "other";

export interface SkuStyle {
  accent: string;
  glyph: GlyphShape;
  family: ProductFamily;
}

export const SKU_STYLES: Record<string, SkuStyle> = {
  // Super foods
  "Moringa Powder": { accent: "#4E732A", glyph: "leaf", family: "superfood" },
  "Carrot Powder": { accent: "#E96A00", glyph: "root", family: "superfood" },
  "Beetroot Powder": { accent: "#A00639", glyph: "root", family: "superfood" },
  "ABC Powder": { accent: "#C45A1A", glyph: "round", family: "superfood" },
  "Amla Powder": { accent: "#365611", glyph: "round", family: "superfood" },
  "Spinach Powder": { accent: "#3E6B24", glyph: "leaf", family: "superfood" },
  "Gongura Powder": { accent: "#6B8F2E", glyph: "leaf", family: "superfood" },
  "Sweet Potato Powder": { accent: "#B1143C", glyph: "root", family: "superfood" },
  "Bitter Gourd Powder": { accent: "#4C781C", glyph: "gourd", family: "superfood" },

  // Rice mixes
  "Moringa Rice Mix": { accent: "#4E732A", glyph: "leaf", family: "riceMix" },
  "Carrot Rice Mix": { accent: "#E96A00", glyph: "root", family: "riceMix" },
  "Beetroot Rice Mix": { accent: "#A00639", glyph: "root", family: "riceMix" },
  "Gongura Rice Mix": { accent: "#6B8F2E", glyph: "leaf", family: "riceMix" },
  "Bitter Gourd Rice Mix": { accent: "#4C781C", glyph: "gourd", family: "riceMix" },

  // Wellness teas
  "Moringa Ginger Cinnamon Tea": {
    accent: "#4E732A",
    glyph: "leaf",
    family: "wellnessTea",
  },
  "Amla Mint Tea": { accent: "#365611", glyph: "leaf", family: "wellnessTea" },
  "Beetroot Ginger Tea": { accent: "#A00639", glyph: "root", family: "wellnessTea" },

  // Fruit powders (shown under Other Dehydrated)
  "Banana Powder": { accent: "#E38C00", glyph: "tropical", family: "other" },
  "Sapota Powder": { accent: "#C99A1E", glyph: "round", family: "other" },
  "Mango Powder": { accent: "#E8A317", glyph: "tropical", family: "other" },

  // Spices & aromatics
  "Onion Powder": { accent: "#9B5E8C", glyph: "bulb", family: "spice" },
  "Ginger Powder": { accent: "#C8860D", glyph: "root", family: "spice" },
  "Garlic Powder": { accent: "#B8A48F", glyph: "bulb", family: "spice" },
  "Coriander Powder": { accent: "#5B8A33", glyph: "leaf", family: "spice" },
  "Mint Powder": { accent: "#3F7D4A", glyph: "leaf", family: "spice" },
  "Curry Leaves Powder": { accent: "#3E6B24", glyph: "leaf", family: "spice" },
  "Green Chilli Powder": { accent: "#5C8A1E", glyph: "chilli", family: "spice" },

  // Others
  "Dried Chintachiguru": { accent: "#6B8F2E", glyph: "leaf", family: "other" },
  "Dried Ponnaganti Aaku": { accent: "#3E6B24", glyph: "leaf", family: "other" },
  "Dried Moringa Leaves": { accent: "#4E732A", glyph: "leaf", family: "other" },
};

/** Bronze fallback keeps an unmapped product on-brand rather than colourless. */
const FALLBACK: SkuStyle = { accent: "#451B03", glyph: "leaf", family: "other" };

export function skuStyle(productName: string): SkuStyle {
  return SKU_STYLES[productName] ?? FALLBACK;
}

/**
 * Short label for filter chips and the shelf taster — strips the product-type
 * suffix so "Moringa Powder" and "Moringa Rice Mix" both read as "Moringa"
 * inside their own family group.
 */
export function shortProductName(name: string): string {
  return name
    .replace(/ Powder$/, "")
    .replace(/ Rice Mix$/, "")
    .replace(/ Tea$/, "")
    .replace(/^Dried /, "");
}

/** Display labels for each family, in the order they should be offered. */
export const FAMILY_LABELS: { value: ProductFamily; label: string }[] = [
  { value: "superfood", label: "Super Foods" },
  { value: "riceMix", label: "Everyday Instant Rice Mixes" },
  { value: "wellnessTea", label: "Wellness Tea Bags" },
  { value: "spice", label: "Spices & Aromatics" },
  { value: "other", label: "Other Dehydrated" },
];
