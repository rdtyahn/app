// Mock data for True Manufacturing site (frontend-only)

export const topNavLinks = [
  { label: "SCIENTIFIC", href: "#scientific" },
  { label: "ICE", href: "#ice" },
  { label: "INTERNATIONAL", href: "#international" },
  { label: "RESIDENTIAL", href: "#residential" },
  { label: "SHOP PARTS", href: "#shop-parts" },
  { label: "SERVICE LOCATOR", href: "#service-locator" },
  { label: "CAREERS", href: "#careers" },
];

export const mainNav = [
  {
    label: "PRODUCTS",
    path: "/products",
    columns: [
      { title: "Reach-In", items: ["Refrigerators", "Freezers", "Dual Temp", "Glass Door"] },
      { title: "Undercounter", items: ["Worktops", "Sandwich / Salad Prep", "Pizza Prep", "Chef Bases"] },
      { title: "Merchandisers", items: ["Glass Door", "Open Air", "Deli Cases", "Bakery Cases"] },
      { title: "Bar", items: ["Back Bar", "Bottle Coolers", "Direct Draw", "Underbar"] },
    ],
  },
  {
    label: "ABOUT",
    path: "/about",
    columns: [
      { title: "Company", items: ["Our Story", "Sustainability", "Newsroom", "Innovation"] },
      { title: "Quality", items: ["Made in USA", "Certifications", "Energy Star", "Awards"] },
    ],
  },
  {
    label: "CONCEPT SOLUTIONS",
    path: "/concept-solutions",
    columns: [
      { title: "Foodservice", items: ["Restaurants", "Pizzeria", "Bakery", "Fast Casual"] },
      { title: "Retail", items: ["Convenience", "Grocery", "Stadiums & Venues", "Bar"] },
    ],
  },
  {
    label: "SPOTLIGHT",
    path: "/spotlight",
    columns: [
      { title: "Featured", items: ["Retail Merchandisers", "Custom Finishes", "True Ice", "PRO Series"] },
    ],
  },
  {
    label: "SUPPORT",
    path: "/support",
    columns: [
      { title: "Help", items: ["Warranty", "Manuals", "Spec Sheets", "Contact Support"] },
      { title: "Service", items: ["Find a Servicer", "Register Product", "FAQs", "Parts Store"] },
    ],
  },
  {
    label: "RESOURCE CENTER",
    path: "/resource-center",
    columns: [
      { title: "Resources", items: ["Brochures", "CAD Drawings", "Energy Guides", "Videos"] },
    ],
  },
];

export const heroSlides = [
  {
    id: 1,
    eyebrow: "A NEW ERA OF TRUE",
    title: "Precision at Every Degree",
    trademark: true,
    cta: "Watch Video",
    ctaType: "video",
    videoUrl: "https://www.youtube.com/embed/eMWMO2wm1J0",
    image: "https://images.unsplash.com/photo-1630459065645-549fe5a56db4?w=1100&q=80",
    bg: "linear-gradient(120deg, #0d2b3e 0%, #234a5e 45%, #cdd8de 100%)",
  },
  {
    id: 2,
    eyebrow: "",
    title: "Retail Merchandisers, Redefining Large Format Refrigeration",
    cta: "Explore Merchandisers",
    ctaType: "link",
    image: "https://images.pexels.com/photos/11449152/pexels-photo-11449152.jpeg?auto=compress&cs=tinysrgb&w=1100",
    bg: "linear-gradient(120deg, #0c2734 0%, #205063 45%, #d3dde1 100%)",
  },
  {
    id: 3,
    eyebrow: "",
    title: "Peak Performance, Effortless Production",
    cta: "Explore Ice Products",
    ctaType: "link",
    image: "https://images.pexels.com/photos/9370121/pexels-photo-9370121.jpeg?auto=compress&cs=tinysrgb&w=1100",
    bg: "linear-gradient(120deg, #102f3c 0%, #2a5d72 45%, #d8e1e4 100%)",
  },
];

export const conceptSolutions = [
  { id: 1, label: "Restaurants", image: "https://images.pexels.com/photos/4253296/pexels-photo-4253296.jpeg?auto=compress&cs=tinysrgb&w=700" },
  { id: 2, label: "Pizzeria", image: "https://images.pexels.com/photos/6375553/pexels-photo-6375553.jpeg?auto=compress&cs=tinysrgb&w=700" },
  { id: 3, label: "Bakery", image: "https://images.pexels.com/photos/3341067/pexels-photo-3341067.jpeg?auto=compress&cs=tinysrgb&w=700" },
  { id: 4, label: "Bar", image: "https://images.pexels.com/photos/9370121/pexels-photo-9370121.jpeg?auto=compress&cs=tinysrgb&w=700" },
  { id: 5, label: "Convenience", image: "https://images.pexels.com/photos/33253022/pexels-photo-33253022.jpeg?auto=compress&cs=tinysrgb&w=700" },
  { id: 6, label: "Deli & Grab-and-Go", image: "https://images.pexels.com/photos/29834252/pexels-photo-29834252.jpeg?auto=compress&cs=tinysrgb&w=700" },
  { id: 7, label: "Grocery", image: "https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=700" },
  { id: 8, label: "Display Cases", image: "https://images.pexels.com/photos/5498223/pexels-photo-5498223.jpeg?auto=compress&cs=tinysrgb&w=700" },
];

export const customizeSection = {
  title: "Customize Your Space",
  text: "Elevate your space with a bold and unique look where design meets durability. Customize your refrigerator with custom powder coating and premium hardware finishes.",
  cta: "Explore Custom Finishes",
  image: "https://images.pexels.com/photos/29834252/pexels-photo-29834252.jpeg?auto=compress&cs=tinysrgb&w=1000",
};

export const warrantySection = {
  eyebrow: "The industry's strongest and most reliable warranty",
  title: "Service Bill Free for 7 Years",
  text: "True Manufacturing is the first and only commercial refrigeration manufacturer to offer a 7-Year Labor, 7-Year Parts and 7-Year Compressor warranty on all hydrocarbon units.",
  cta: "View All Warranty Information",
  tagline: "Our commitment to world-class commercial refrigeration makes us the true choice.",
  image: "https://images.unsplash.com/photo-1630459065645-549fe5a56db4?w=900&q=80",
};

export const partsSection = {
  eyebrow: "THE TRUE PARTS STORE",
  title: "Shop Direct and Save",
  text: "Our expansive domestic parts inventory ensures the most efficient service turnaround possible.",
  buttons: ["Distribution", "End User"],
  image: "https://images.unsplash.com/photo-1601599967100-f16100982063?w=1000&q=80",
};

export const supportSection = {
  eyebrow: "CUSTOMER SUPPORT",
  text: "Our extensive support network of True professionals is dedicated to keeping your kitchen running smoothly.",
  cta: "Get Support",
};

export const statsBar = [
  { value: "75+", label: "Years of Innovation" },
  { value: "Made", label: "in the U.S.A." },
  { value: "7/7/7", label: "Year Warranty" },
  { value: "100+", label: "Countries Served" },
];

export const footerColumns = [
  { title: "Products", links: ["Refrigerators", "Freezers", "Merchandisers", "Undercounter", "Bar Equipment"] },
  { title: "Concept Solutions", links: ["Restaurants", "Pizzeria", "Bakery", "Bar", "Stadiums & Venues"] },
  { title: "Support", links: ["Warranty", "Manuals", "Spec Sheets", "Service Locator", "Parts Store"] },
  { title: "Company", links: ["About Us", "Careers", "Newsroom", "Sustainability", "Contact Us"] },
];
