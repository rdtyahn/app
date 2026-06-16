import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search, ArrowRight, ShieldCheck, Truck, Globe2, Headphones, CheckCircle2,
} from "lucide-react";
import api from "../lib/api";
import ProductCard from "../components/ProductCard";
import { CATEGORY_META, CATEGORY_ORDER } from "../data/categories";

const HERO_IMG = "https://images.unsplash.com/photo-1553413077-190dd305871c?w=1600&q=80";

const trustItems = [
  { icon: ShieldCheck, title: "Quality Assured", text: "Certified products meeting international standards." },
  { icon: Globe2, title: "Global Sourcing", text: "Trusted supplier network across continents." },
  { icon: Truck, title: "Reliable Logistics", text: "On-time delivery with full shipment tracking." },
  { icon: Headphones, title: "Dedicated Support", text: "Expert B2B account managers at your service." },
];

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/categories").then((r) => setCategories(r.data)).catch(() => {});
    api.get("/products", { params: { featured: true } }).then((r) => setFeatured(r.data.slice(0, 4))).catch(() => {});
  }, []);

  const submitSearch = (e) => {
    e.preventDefault();
    navigate(`/products?search=${encodeURIComponent(q)}`);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-[#0d2440] overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="Warehouse" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d2440] via-[#0d2440]/90 to-[#0d2440]/50" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-5 py-24 md:py-32">
          <div className="max-w-2xl">
            <span className="inline-block bg-[#1e5fa8]/20 text-[#7fb2e8] text-sm font-semibold px-3 py-1.5 rounded-full mb-6 border border-[#1e5fa8]/30">
              Trusted B2B Supply Partner Since 1998
            </span>
            <h1 className="text-white font-extrabold text-4xl md:text-6xl leading-[1.08] mb-6">
              Reliable Sourcing for Industry that Never Stops
            </h1>
            <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-xl">
              From food ingredients to construction materials, Apex Trading &amp; Supply delivers
              Supply delivers quality products at scale &mdash; with the dependability your business depends on.
            </p>
            <form onSubmit={submitSearch} className="flex flex-col sm:flex-row gap-3 max-w-xl mb-6">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search for products, materials, supplies..."
                  className="w-full pl-11 pr-4 py-3.5 rounded-lg bg-white text-slate-800 outline-none focus:ring-2 focus:ring-[#1e5fa8]"
                />
              </div>
              <button type="submit" className="bg-[#1e5fa8] hover:bg-[#16487f] text-white font-semibold px-7 py-3.5 rounded-lg transition-colors whitespace-nowrap">
                Search
              </button>
            </form>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="flex items-center gap-2 text-white font-semibold hover:text-[#7fb2e8] transition-colors">
                Browse Catalog <ArrowRight size={18} />
              </Link>
              <span className="text-white/30">|</span>
              <Link to="/contact" className="flex items-center gap-2 text-white font-semibold hover:text-[#7fb2e8] transition-colors">
                Request a Quote <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-b border-slate-100 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
          {trustItems.map((t) => (
            <div key={t.title} className="flex items-start gap-4 py-7 sm:px-6 first:sm:pl-0">
              <div className="w-11 h-11 rounded-lg bg-[#1e5fa8]/10 flex items-center justify-center shrink-0">
                <t.icon size={22} className="text-[#1e5fa8]" />
              </div>
              <div>
                <h3 className="font-bold text-[#0d2440] mb-1">{t.title}</h3>
                <p className="text-sm text-slate-500 leading-snug">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[1280px] mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[#1e5fa8] font-semibold tracking-wide uppercase text-sm">Our Divisions</span>
            <h2 className="text-[#0d2440] font-extrabold text-3xl md:text-4xl mt-2 mb-4">Product Categories</h2>
            <p className="text-slate-500">Four specialized divisions, one dependable supply partner for your entire operation.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORY_ORDER.map((slug) => {
              const meta = CATEGORY_META[slug];
              const Icon = meta.icon;
              const data = categories.find((c) => c.slug === slug);
              return (
                <Link
                  key={slug}
                  to={`/products?category=${slug}`}
                  className="group bg-white rounded-xl border border-slate-200 p-7 hover:border-[#1e5fa8] hover:shadow-lg transition-all"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#0d2440] flex items-center justify-center mb-5 group-hover:bg-[#1e5fa8] transition-colors">
                    <Icon size={26} className="text-white" />
                  </div>
                  <h3 className="font-bold text-[#0d2440] text-lg mb-2 leading-snug">{meta.name}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-4">{meta.blurb}</p>
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-[#1e5fa8]">
                    {data ? `${data.product_count} Products` : "Explore"}
                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-5">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-[#1e5fa8] font-semibold tracking-wide uppercase text-sm">Catalog Highlights</span>
              <h2 className="text-[#0d2440] font-extrabold text-3xl md:text-4xl mt-2">Featured Products</h2>
            </div>
            <Link to="/products" className="hidden sm:flex items-center gap-2 font-semibold text-[#1e5fa8] hover:text-[#16487f] transition-colors">
              View All <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Why choose / CTA */}
      <section className="py-20 bg-[#0d2440]">
        <div className="max-w-[1280px] mx-auto px-5 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-white font-extrabold text-3xl md:text-4xl mb-5 leading-tight">
              Why partner with Apex Trading &amp; Supply?
            </h2>
            <p className="text-white/60 leading-relaxed mb-7">
              We combine deep sourcing expertise with rigorous quality control and dependable
              logistics, so you get the right products, on time, every time.
            </p>
            <ul className="space-y-3.5">
              {[
                "25+ years of trusted B2B trading experience",
                "Stringent quality assurance and certified suppliers",
                "Competitive wholesale and volume pricing",
                "Fast quoting and responsive account management",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-white/80">
                  <CheckCircle2 size={20} className="text-[#7fb2e8] mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/contact" className="inline-flex items-center gap-2 mt-8 bg-[#1e5fa8] hover:bg-[#2a6fbf] text-white font-semibold px-7 py-3.5 rounded-lg transition-colors">
              Request a Quote <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {[["25+", "Years in Business"], ["1,200+", "B2B Clients"], ["40+", "Countries Served"], ["99.2%", "On-Time Delivery"]].map(([num, label]) => (
              <div key={label} className="bg-white/5 border border-white/10 rounded-xl p-7 text-center">
                <div className="text-[#7fb2e8] font-extrabold text-4xl mb-2">{num}</div>
                <div className="text-white/60 text-sm font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
