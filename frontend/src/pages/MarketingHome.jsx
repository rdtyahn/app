import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import api from "../lib/api";
import ShopProductCard from "../components/shop/ShopProductCard";
import HeroSlider from "../components/true/HeroSlider";
import ConceptSolutions, { StatsBar } from "../components/true/ConceptSolutions";
import { CustomizeSpace, Warranty } from "../components/true/FeatureSections";
import { PartsStore, CustomerSupport } from "../components/true/PartsSupport";

const FeaturedCollection = () => {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.get("/shop/products", { params: { featured: true } }).then((r) => setFeatured(r.data.slice(0, 4))).catch(() => {});
    api.get("/shop/categories").then((r) => setCategories(r.data)).catch(() => {});
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1480px] mx-auto px-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[#1b7ba0] font-semibold tracking-wide uppercase text-sm">The Professional Shop</span>
            <h2 className="text-[#0d2b3e] font-extrabold text-3xl md:text-4xl mt-2">Equip Your Kitchen</h2>
            <p className="text-slate-500 mt-2 max-w-xl">
              A curated boutique of professional-grade tools and equipment, chosen for chefs who demand more.
            </p>
          </div>
          <Link to="/shop" className="inline-flex items-center gap-2 bg-[#1b7ba0] hover:bg-[#146283] text-white font-semibold px-6 py-3 rounded-lg transition-colors whitespace-nowrap">
            Shop All <ArrowRight size={18} />
          </Link>
        </div>

        {/* Category chips */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to={`/shop?category=${c.slug}`}
              className="px-4 py-2 rounded-full border border-slate-200 text-sm font-semibold text-[#0d2b3e] hover:border-[#1b7ba0] hover:text-[#1b7ba0] transition-colors"
            >
              {c.name} <span className="text-slate-400">({c.product_count})</span>
            </Link>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((p) => <ShopProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  );
};

const MarketingHome = () => (
  <>
    <HeroSlider />
    <StatsBar />
    <FeaturedCollection />
    <ConceptSolutions />
    <CustomizeSpace />
    <Warranty />
    <PartsStore />
    <CustomerSupport />
  </>
);

export default MarketingHome;
