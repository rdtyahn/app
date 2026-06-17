export const formatPrice = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n || 0);

export const SHOP_CATEGORY_LABELS = {
  cutlery: "Cutlery & Knives",
  cookware: "Cookware",
  prep: "Prep Tools",
  commercial: "Commercial Equipment",
  utensils: "Utensils & Smallwares",
};
