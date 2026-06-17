import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Snowflake, Palette, Sparkles, Leaf } from "lucide-react";
import { PageHero, CTASection } from "../components/true/PageBits";

const features = [
  {
    tag: "Innovation", icon: Snowflake,
    title: "Precision at Every Degree",
    text: "Our latest control platform holds tighter temperature tolerances and reacts faster to door openings and load changes \u2014 protecting product quality through the busiest service.",
    image: "https://images.unsplash.com/photo-1601599967100-f16100982063?w=1000&q=80",
  },
  {
    tag: "Retail", icon: Sparkles,
    title: "Retail Merchandisers",
    text: "Redefining large-format refrigeration with brilliant LED lighting, low-E glass and shelving that turns cold storage into a sales-driving display.",
    image: "https://images.pexels.com/photos/11449152/pexels-photo-11449152.jpeg?auto=compress&cs=tinysrgb&w=1000",
  },
  {
    tag: "Custom", icon: Palette,
    title: "Custom Finishes",
    text: "Where design meets durability. Customize your refrigerator with premium powder-coat colors and hardware to make a bold statement in any space.",
    image: "https://images.pexels.com/photos/29834252/pexels-photo-29834252.jpeg?auto=compress&cs=tinysrgb&w=1000",
  },
  {
    tag: "Sustainability", icon: Leaf,
    title: "Hydrocarbon Refrigeration",
    text: "Natural refrigerants deliver superior efficiency and a dramatically lower environmental footprint \u2014 the foundation of our industry-leading 7/7/7 warranty.",
    image: "https://images.pexels.com/photos/9370121/pexels-photo-9370121.jpeg?auto=compress&cs=tinysrgb&w=1000",
  },
];

const Spotlight = () => (
  <div>
    <PageHero
      eyebrow="Spotlight"
      title="Innovation That Sets True Apart"
      subtitle="A closer look at the technology, design and sustainability advances that make True the true choice in commercial refrigeration."
      image="https://images.pexels.com/photos/11449152/pexels-photo-11449152.jpeg?auto=compress&cs=tinysrgb&w=1400"
    />

    <section className="py-20">
      <div className="max-w-[1280px] mx-auto px-5 space-y-16">
        {features.map((f, i) => (
          <div key={f.title} className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 ? "lg:[&>div:first-child]:order-2" : ""}`}>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img src={f.image} alt={f.title} loading="lazy" className="w-full h-[360px] object-cover" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 bg-[#1b7ba0]/10 text-[#1b7ba0] font-semibold text-sm px-3 py-1.5 rounded-full mb-4">
                <f.icon size={16} /> {f.tag}
              </div>
              <h2 className="text-[#0d2b3e] font-extrabold text-3xl mb-4">{f.title}</h2>
              <p className="text-slate-600 leading-relaxed text-lg mb-6">{f.text}</p>
              <Link to="/shop" className="inline-flex items-center gap-2 text-[#1b7ba0] font-semibold">
                Explore products <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>

    <CTASection title="See innovation in action." />
  </div>
);

export default Spotlight;
