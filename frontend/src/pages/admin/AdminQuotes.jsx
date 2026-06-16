import React, { useEffect, useState } from "react";
import { FileText, Mail, Phone, Building2, Package, Trash2, Check, Clock } from "lucide-react";
import api from "../../lib/api";

const statusOptions = [
  { value: "new", label: "New", className: "bg-amber-50 text-amber-700 border-amber-200" },
  { value: "contacted", label: "Contacted", className: "bg-blue-50 text-blue-700 border-blue-200" },
  { value: "closed", label: "Closed", className: "bg-slate-100 text-slate-600 border-slate-200" },
];

const AdminQuotes = () => {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get("/admin/quotes");
      setQuotes(res.data);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    await api.patch(`/admin/quotes/${id}?status=${status}`);
    setQuotes((qs) => qs.map((q) => (q.id === id ? { ...q, status } : q)));
  };
  const remove = async (id) => {
    await api.delete(`/admin/quotes/${id}`);
    setQuotes((qs) => qs.filter((q) => q.id !== id));
  };

  const filtered = filter === "all" ? quotes : quotes.filter((q) => q.status === filter);
  const fmt = (d) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <div>
      <div className="mb-7">
        <h1 className="text-2xl font-extrabold text-[#0d2440]">Quote Requests</h1>
        <p className="text-slate-500">{quotes.length} total requests from customers.</p>
      </div>

      <div className="flex gap-2 mb-5">
        {["all", "new", "contacted", "closed"].map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize transition-colors ${filter === f ? "bg-[#1e5fa8] text-white" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="py-16 text-center text-slate-400">Loading...</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 py-16 text-center">
          <FileText size={44} className="text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500">No quote requests found.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((q) => {
            const st = statusOptions.find((s) => s.value === q.status) || statusOptions[0];
            return (
              <div key={q.id} className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-bold text-[#0d2440]">{q.name}</h3>
                      <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${st.className}`}>{st.label}</span>
                    </div>
                    <p className="text-xs text-slate-400 flex items-center gap-1"><Clock size={12} /> {fmt(q.created_at)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select value={q.status} onChange={(e) => updateStatus(q.id, e.target.value)} className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 bg-white outline-none focus:border-[#1e5fa8]">
                      {statusOptions.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                    </select>
                    <button onClick={() => remove(q.id)} className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:border-rose-300 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                {q.product_title && (
                  <div className="inline-flex items-center gap-1.5 bg-slate-50 text-slate-600 text-sm px-3 py-1.5 rounded-lg mb-3">
                    <Package size={14} className="text-[#1e5fa8]" /> {q.product_title}
                  </div>
                )}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm mb-3">
                  <Detail icon={Mail} value={q.email} href={`mailto:${q.email}`} />
                  {q.phone && <Detail icon={Phone} value={q.phone} href={`tel:${q.phone}`} />}
                  {q.company && <Detail icon={Building2} value={q.company} />}
                  {q.quantity && <Detail icon={Package} value={`Qty: ${q.quantity}`} />}
                </div>
                {q.message && <p className="text-sm text-slate-600 bg-slate-50 rounded-lg p-3.5 leading-relaxed">{q.message}</p>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

const Detail = ({ icon: Icon, value, href }) => {
  const content = (
    <span className="flex items-center gap-2 text-slate-600 truncate">
      <Icon size={15} className="text-slate-400 shrink-0" /> <span className="truncate">{value}</span>
    </span>
  );
  return href ? <a href={href} className="hover:text-[#1e5fa8]">{content}</a> : content;
};

export default AdminQuotes;
