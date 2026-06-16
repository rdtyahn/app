import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, FileText, Mail, Bell, Plus, ArrowRight } from "lucide-react";
import api from "../../lib/api";
import { CATEGORY_META, CATEGORY_ORDER } from "../../data/categories";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentQuotes, setRecentQuotes] = useState([]);

  useEffect(() => {
    api.get("/admin/stats").then((r) => setStats(r.data)).catch(() => {});
    api.get("/admin/quotes").then((r) => setRecentQuotes(r.data.slice(0, 5))).catch(() => {});
  }, []);

  const cards = [
    { label: "Total Products", value: stats?.products, icon: Package, color: "bg-[#1e5fa8]", to: "/admin/products" },
    { label: "Quote Requests", value: stats?.quotes, icon: FileText, color: "bg-emerald-600", to: "/admin/quotes" },
    { label: "New Quotes", value: stats?.new_quotes, icon: Bell, color: "bg-amber-500", to: "/admin/quotes" },
    { label: "Inquiries", value: stats?.contacts, icon: Mail, color: "bg-violet-600", to: "/admin/contacts" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-7">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0d2440]">Dashboard</h1>
          <p className="text-slate-500">Overview of your catalog and customer activity.</p>
        </div>
        <Link to="/admin/products/new" className="inline-flex items-center gap-2 bg-[#1e5fa8] hover:bg-[#16487f] text-white font-semibold px-5 py-2.5 rounded-lg transition-colors">
          <Plus size={18} /> Add Product
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {cards.map((c) => (
          <Link key={c.label} to={c.to} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-11 h-11 rounded-lg ${c.color} flex items-center justify-center`}>
                <c.icon size={22} className="text-white" />
              </div>
              <ArrowRight size={18} className="text-slate-300" />
            </div>
            <div className="text-3xl font-extrabold text-[#0d2440]">{c.value ?? "\u2014"}</div>
            <div className="text-sm text-slate-500 mt-1">{c.label}</div>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* By category */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="font-bold text-[#0d2440] mb-5">Products by Category</h2>
          <div className="space-y-4">
            {CATEGORY_ORDER.map((slug) => {
              const count = stats?.by_category?.[slug] || 0;
              const total = stats?.products || 1;
              const pct = Math.round((count / total) * 100);
              const Icon = CATEGORY_META[slug].icon;
              return (
                <div key={slug}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
                      <Icon size={16} className="text-[#1e5fa8]" /> {CATEGORY_META[slug].name}
                    </span>
                    <span className="text-sm font-semibold text-[#0d2440]">{count}</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#1e5fa8] rounded-full transition-all" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent quotes */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-[#0d2440]">Recent Quote Requests</h2>
            <Link to="/admin/quotes" className="text-sm font-semibold text-[#1e5fa8]">View all</Link>
          </div>
          {recentQuotes.length === 0 ? (
            <p className="text-slate-400 text-sm py-6 text-center">No quote requests yet.</p>
          ) : (
            <div className="space-y-3">
              {recentQuotes.map((q) => (
                <div key={q.id} className="flex items-center justify-between py-2.5 border-b border-slate-100 last:border-0">
                  <div className="min-w-0">
                    <p className="font-semibold text-[#0d2440] text-sm truncate">{q.name}</p>
                    <p className="text-xs text-slate-400 truncate">{q.product_title || "General inquiry"}</p>
                  </div>
                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${q.status === "new" ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-500"}`}>
                    {q.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
