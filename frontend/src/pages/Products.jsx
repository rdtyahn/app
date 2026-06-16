import React, { useEffect, useState, useCallback } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search, SlidersHorizontal, X, PackageSearch } from "lucide-react";
import api from "../lib/api";
import ProductCard from "../components/ProductCard";
import { CATEGORY_META, CATEGORY_ORDER } from "../data/categories";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "";
  const search = searchParams.get("search") || "";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState(search);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (category) params.category = category;
      if (search) params.search = search;
      const res = await api.get("/products", { params });
      setProducts(res.data);
    } catch (e) {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [category, search]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);
  useEffect(() => { setSearchInput(search); }, [search]);

  const setCategory = (slug) => {
    const next = new URLSearchParams(searchParams);
    if (slug) next.set("category", slug);
    else next.delete("category");
    setSearchParams(next);
  };

  const submitSearch = (e) => {
    e.preventDefault();
    const next = new URLSearchParams(searchParams);
    if (searchInput) next.set("search", searchInput);
    else next.delete("search");
    setSearchParams(next);
  };

  const activeMeta = category ? CATEGORY_META[category] : null;

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Page header */}
      <div className="bg-[#0d2440] py-14">
        <div className="max-w-[1280px] mx-auto px-5">
          <nav className="text-white/50 text-sm mb-3 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white/80">{activeMeta ? activeMeta.name : "All Products"}</span>
          </nav>
          <h1 className="text-white font-extrabold text-3xl md:text-4xl">
            {activeMeta ? activeMeta.name : "Product Catalog"}
          </h1>
          {activeMeta && <p className="text-white/60 mt-2 max-w-2xl">{activeMeta.blurb}</p>}
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-5 py-10">
        <div className="grid lg:grid-cols-[260px_1fr] gap-8">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-28 h-fit">
            <div className="bg-white rounded-xl border border-slate-200 p-5">
              <h3 className="flex items-center gap-2 font-bold text-[#0d2440] mb-4">
                <SlidersHorizontal size={17} /> Categories
              </h3>
              <ul className="space-y-1">
                <li>
                  <button
                    onClick={() => setCategory("")}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      !category ? "bg-[#1e5fa8] text-white" : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    All Products
                  </button>
                </li>
                {CATEGORY_ORDER.map((slug) => (
                  <li key={slug}>
                    <button
                      onClick={() => setCategory(slug)}
                      className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        category === slug ? "bg-[#1e5fa8] text-white" : "text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {CATEGORY_META[slug].name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Main */}
          <div>
            <div className="flex flex-col sm:flex-row gap-3 mb-6 items-center justify-between">
              <form onSubmit={submitSearch} className="relative w-full sm:max-w-sm">
                <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 bg-white outline-none focus:border-[#1e5fa8] text-sm"
                />
              </form>
              <p className="text-sm text-slate-500 whitespace-nowrap">
                {loading ? "Loading..." : `${products.length} product${products.length !== 1 ? "s" : ""} found`}
              </p>
            </div>

            {search && (
              <div className="mb-5 inline-flex items-center gap-2 bg-white border border-slate-200 rounded-full px-3.5 py-1.5 text-sm">
                <span className="text-slate-600">Search: <strong className="text-[#0d2440]">{search}</strong></span>
                <button onClick={() => { const n = new URLSearchParams(searchParams); n.delete("search"); setSearchParams(n); }}>
                  <X size={15} className="text-slate-400 hover:text-slate-700" />
                </button>
              </div>
            )}

            {loading ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-xl border border-slate-200 h-80 animate-pulse" />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 py-20 text-center">
                <PackageSearch size={48} className="text-slate-300 mx-auto mb-4" />
                <h3 className="font-bold text-[#0d2440] text-lg mb-1">No products found</h3>
                <p className="text-slate-500">Try adjusting your search or category filters.</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
