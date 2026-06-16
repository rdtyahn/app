// Shared category metadata (mirrors backend slugs)
import { Wheat, ChefHat, HardHat, Boxes } from "lucide-react";

export const CATEGORY_META = {
  "food-ingredient": {
    name: "Food & Ingredient Supply",
    short: "Food & Ingredient",
    icon: Wheat,
    blurb: "Bulk grains, oils, spices & packaged ingredients.",
  },
  "kitchen-supply": {
    name: "Kitchen Supply",
    short: "Kitchen Supply",
    icon: ChefHat,
    blurb: "Commercial kitchen equipment & stainless steel ware.",
  },
  construction: {
    name: "Construction",
    short: "Construction",
    icon: HardHat,
    blurb: "Building materials, steel, cement & site tools.",
  },
  "trading-wholesale": {
    name: "Trading Company (Wholesale)",
    short: "Trading / Wholesale",
    icon: Boxes,
    blurb: "Wholesale distribution & global sourcing.",
  },
};

export const CATEGORY_ORDER = [
  "food-ingredient",
  "kitchen-supply",
  "construction",
  "trading-wholesale",
];

export const STOCK_LABELS = {
  in_stock: { label: "In Stock", className: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  out_of_stock: { label: "Out of Stock", className: "bg-rose-50 text-rose-700 border-rose-200" },
  made_to_order: { label: "Made to Order", className: "bg-amber-50 text-amber-700 border-amber-200" },
};
