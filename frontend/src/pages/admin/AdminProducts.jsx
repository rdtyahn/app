import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2, Search, Package, ImageOff } from "lucide-react";
import api from "../../lib/api";
import { CATEGORY_META, CATEGORY_ORDER, STOCK_LABELS } from "../../data/categories";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get("/admin/products");
      setProducts(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    await api.delete(`/admin/products/${deleteTarget.id}`);
    setDeleteTarget(null);
    load();
  };

  const filtered = products.filter((p) => {
    const matchCat = !catFilter || p.category === catFilter;
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || (p.sku || "").toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-7">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0d2440]">Products</h1>
          <p className="text-slate-500">{products.length} products in your catalog.</p>
        </div>
        <Link to="/admin/products/new" className="inline-flex items-center gap-2 bg-[#1e5fa8] hover:bg-[#16487f] text-white font-semibold px-5 py-2.5 rounded-lg transition-colors">
          <Plus size={18} /> Add Product
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 mb-5 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title or SKU..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-[#1e5fa8] text-sm"
          />
        </div>
        <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-[#1e5fa8] text-sm bg-white">
          <option value="">All Categories</option>
          {CATEGORY_ORDER.map((slug) => <option key={slug} value={slug}>{CATEGORY_META[slug].name}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-slate-400">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="p-16 text-center">
            <Package size={44} className="text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500">No products found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                  <th className="py-3.5 px-5 font-semibold">Product</th>
                  <th className="py-3.5 px-5 font-semibold">Category</th>
                  <th className="py-3.5 px-5 font-semibold">SKU</th>
                  <th className="py-3.5 px-5 font-semibold">Stock</th>
                  <th className="py-3.5 px-5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => {
                  const stock = STOCK_LABELS[p.stock_status] || STOCK_LABELS.in_stock;
                  return (
                    <tr key={p.id} className="border-t border-slate-100 hover:bg-slate-50/50">
                      <td className="py-3 px-5">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden shrink-0 flex items-center justify-center">
                            {p.images?.[0] ? <img src={p.images[0]} alt="" className="w-full h-full object-cover" /> : <ImageOff size={18} className="text-slate-300" />}
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-[#0d2440] text-sm truncate max-w-[260px]">{p.title}</p>
                            {p.featured && <span className="text-[10px] font-semibold text-[#1e5fa8]">FEATURED</span>}
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-5 text-sm text-slate-600">{CATEGORY_META[p.category]?.short}</td>
                      <td className="py-3 px-5 text-sm text-slate-500">{p.sku || "\u2014"}</td>
                      <td className="py-3 px-5">
                        <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${stock.className}`}>{stock.label}</span>
                      </td>
                      <td className="py-3 px-5">
                        <div className="flex items-center justify-end gap-2">
                          <Link to={`/admin/products/${p.id}/edit`} className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#1e5fa8] hover:border-[#1e5fa8] transition-colors">
                            <Pencil size={16} />
                          </Link>
                          <button onClick={() => setDeleteTarget(p)} className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:text-rose-600 hover:border-rose-300 transition-colors">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-5" onClick={() => setDeleteTarget(null)}>
          <div className="bg-white rounded-xl p-6 max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
            <div className="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center mb-4">
              <Trash2 size={22} className="text-rose-600" />
            </div>
            <h3 className="text-lg font-bold text-[#0d2440] mb-2">Delete Product</h3>
            <p className="text-slate-500 text-sm mb-6">Are you sure you want to delete <strong>{deleteTarget.title}</strong>? This cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteTarget(null)} className="flex-1 py-2.5 rounded-lg border border-slate-200 font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
              <button onClick={confirmDelete} className="flex-1 py-2.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold transition-colors">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
