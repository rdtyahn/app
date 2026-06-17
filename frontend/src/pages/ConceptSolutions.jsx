import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHero, SectionHeading, CTASection } from "../components/true/PageBits";

const segments = [
  { label: "Restaurants", image: "https://images.pexels.com/photos/4253296/pexels-photo-4253296.jpeg?auto=compress&cs=tinysrgb&w=800", text: "Reach-ins, prep tables and undercounter units configured for the pace of full-service dining." },
  { label: "Pizzeria", image: "https://images.pexels.com/photos/6375553/pexels-photo-6375553.jpeg?auto=compress&cs=tinysrgb&w=800", text: "Pizza prep tables with refrigerated rails keep toppings cold and tickets moving." },
  { label: "Bakery", image: "https://images.pexels.com/photos/3341067/pexels-photo-3341067.jpeg?auto=compress&cs=tinysrgb&w=800", text: "Display cases and dough retarders that protect freshness and showcase your craft." },
  { label: "Bar", image: "https://images.pexels.com/photos/9370121/pexels-photo-9370121.jpeg?auto=compress&cs=tinysrgb&w=800", text: "Back bar coolers, bottle coolers and direct-draw systems for ice-cold, fast service." },
  { label: "Convenience", image: "https://images.pexels.com/photos/33253022/pexels-photo-33253022.jpeg?auto=compress&cs=tinysrgb&w=800", text: "High-visibility merchandisers that drive impulse sales and grab-and-go volume." },
  { label: "Grocery", image: "https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=800", text: "Open-air and glass door cases engineered for the energy and footprint of retail." },
  { label: "Deli & Grab-and-Go", image: "https://images.pexels.com/photos/29834252/pexels-photo-29834252.jpeg?auto=compress&cs=tinysrgb&w=800", text: "Refrigerated deli cases that hold safe temperatures and present product beautifully." },
  { label: "Stadiums & Venues", image: "https://images.pexels.com/photos/5498223/pexels-photo-5498223.jpeg?auto=compress&cs=tinysrgb&w=800", text: "High-capacity refrigeration built to handle the surge of large-format service." },
];

const ConceptSolutionsPage = () => (
  <div>
    <PageHero
      eyebrow="Concept Solutions"
      title="Refrigeration Built Around Your Concept"
      subtitle="True provides diverse units to suit your needs, with innovative designs and the coldest holding temperatures &mdash; tailored to the way your business actually runs."
      image="https://images.pexels.com/photos/4253296/pexels-photo-4253296.jpeg?auto=compress&cs=tinysrgb&w=1400"
    />

    <section className="py-20">
      <div className="max-w-[1280px] mx-auto px-5">
        <SectionHeading eyebrow="By Industry" title="Solutions for Every Operation" center
          subtitle="Select your segment to see how True equips kitchens like yours." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {segments.map((s) => (
            <Link key={s.label} to="/shop" className="group rounded-xl overflow-hidden bg-white border border-slate-200 hover:shadow-xl transition-all flex flex-col">
              <div className="h-44 overflow-hidden">
                <img src={s.image} alt={s.label} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-bold text-[#0d2b3e] text-lg mb-2 group-hover:text-[#1b7ba0] transition-colors">{s.label}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-4">{s.text}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 text-[#1b7ba0] font-semibold text-sm">
                  Explore <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <CTASection title="Design the perfect kitchen." subtitle="Tell us about your concept and our specialists will recommend the ideal configuration." primary={{ label: "Browse Equipment", to: "/shop" }} />
  </div>
);

export default ConceptSolutionsPage;
