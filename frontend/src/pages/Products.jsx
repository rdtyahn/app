import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Snowflake, ShieldCheck, Factory, Leaf } from "lucide-react";
import { PageHero, SectionHeading, CTASection } from "../components/true/PageBits";

const families = [
  {
    title: "Reach-In Refrigerators & Freezers",
    text: "The backbone of any professional kitchen. Foamed-in-place insulation and high-efficiency hydrocarbon systems deliver the coldest, most consistent holding temperatures, shift after shift.",
    image: "https://images.unsplash.com/photo-1601599967100-f16100982063?w=900&q=80",
    features: ["Hydrocarbon refrigeration", "Stainless steel build", "Self-closing doors"],
    to: "/shop?category=commercial",
  },
  {
    title: "Undercounter & Worktop",
    text: "Space-saving refrigeration that doubles as prep surface. Engineered to fit tight lines while keeping product at safe, stable temperatures within easy reach.",
    image: "https://images.unsplash.com/photo-1723902500132-7de6112d5627?w=900&q=80",
    features: ["Compact footprint", "Durable worktop", "Front-breathing design"],
    to: "/shop?category=commercial",
  },
  {
    title: "Food Prep Tables",
    text: "Sandwich, salad, and pizza prep stations built for speed and food safety. Refrigerated rails keep ingredients cold while your team builds tickets at pace.",
    image: "https://images.pexels.com/photos/6375553/pexels-photo-6375553.jpeg?auto=compress&cs=tinysrgb&w=900",
    features: ["Refrigerated pan rail", "NSF certified", "Cutting board included"],
    to: "/shop?category=prep",
  },
  {
    title: "Glass Door Merchandisers",
    text: "Put product on display and drive impulse sales. Bright LED lighting and crystal-clear glass showcase beverages and grab-and-go while holding precise temperatures.",
    image: "https://images.pexels.com/photos/11449152/pexels-photo-11449152.jpeg?auto=compress&cs=tinysrgb&w=900",
    features: ["LED interior lighting", "Low-E glass doors", "Adjustable shelving"],
    to: "/shop?category=commercial",
  },
  {
    title: "Bar & Beverage Equipment",
    text: "Back bar coolers, bottle coolers, and direct-draw systems designed to keep service fast and drinks ice-cold during the busiest rush.",
    image: "https://images.pexels.com/photos/9370121/pexels-photo-9370121.jpeg?auto=compress&cs=tinysrgb&w=900",
    features: ["Recessed handles", "High-volume cooling", "Galvanized interior"],
    to: "/shop?category=utensils",
  },
  {
    title: "Cutlery & Smallwares",
    text: "From forged chef's knives to fine-mesh strainers, our curated smallwares bring professional-grade quality to every station in the house.",
    image: "https://images.unsplash.com/photo-1614362705324-8da11fd16754?w=900&q=80",
    features: ["Forged high-carbon steel", "Boutique selection", "Built to endure"],
    to: "/shop?category=cutlery",
  },
];

const pillars = [
  { icon: Snowflake, title: "Precision Cooling", text: "Stable temperatures down to the coldest holding points." },
  { icon: ShieldCheck, title: "7/7/7 Warranty", text: "Industry-leading coverage on hydrocarbon units." },
  { icon: Factory, title: "Made in the U.S.A.", text: "Built to exacting standards in our own facilities." },
  { icon: Leaf, title: "Energy Efficient", text: "Natural refrigerants and Energy Star performance." },
];

const Products = () => (
  <div>
    <PageHero
      eyebrow="Our Products"
      title="Commercial Refrigeration & Professional Equipment"
      subtitle="A complete range of best-in-class refrigerators, freezers, prep stations, merchandisers and culinary tools &mdash; engineered for the demands of the professional kitchen."
      image="https://images.unsplash.com/photo-1630459065645-549fe5a56db4?w=1400&q=80"
    />

    {/* Pillars */}
    <section className="border-b border-slate-100 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
        {pillars.map((p) => (
          <div key={p.title} className="flex items-start gap-4 py-7 sm:px-6 first:sm:pl-0">
            <div className="w-11 h-11 rounded-lg bg-[#1b7ba0]/10 flex items-center justify-center shrink-0">
              <p.icon size={22} className="text-[#1b7ba0]" />
            </div>
            <div>
              <h3 className="font-bold text-[#0d2b3e] mb-1">{p.title}</h3>
              <p className="text-sm text-slate-500 leading-snug">{p.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Families */}
    <section className="py-20 bg-slate-50">
      <div className="max-w-[1280px] mx-auto px-5">
        <SectionHeading eyebrow="Product Lines" title="Explore the Range" center
          subtitle="Six product families covering every cold and prep need in your operation." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {families.map((f) => (
            <div key={f.title} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
              <div className="h-48 overflow-hidden">
                <img src={f.image} alt={f.title} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-bold text-[#0d2b3e] text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-4">{f.text}</p>
                <ul className="space-y-1.5 mb-5">
                  {f.features.map((ft) => (
                    <li key={ft} className="flex items-center gap-2 text-sm text-slate-600">
                      <Check size={15} className="text-[#1b7ba0]" /> {ft}
                    </li>
                  ))}
                </ul>
                <Link to={f.to} className="mt-auto inline-flex items-center gap-1.5 text-[#1b7ba0] font-semibold text-sm">
                  Shop this line <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <CTASection />
  </div>
);

export default Products;
