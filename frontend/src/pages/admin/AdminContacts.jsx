import React, { useEffect, useState } from "react";
import { Mail, Phone, Building2, Trash2, Clock, MessageSquare } from "lucide-react";
import api from "../../lib/api";

const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get("/admin/contacts");
      setContacts(res.data);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    await api.delete(`/admin/contacts/${id}`);
    setContacts((cs) => cs.filter((c) => c.id !== id));
  };

  const fmt = (d) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <div>
      <div className="mb-7">
        <h1 className="text-2xl font-extrabold text-[#0d2440]">Contact Inquiries</h1>
        <p className="text-slate-500">{contacts.length} messages from your contact form.</p>
      </div>

      {loading ? (
        <div className="py-16 text-center text-slate-400">Loading...</div>
      ) : contacts.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 py-16 text-center">
          <MessageSquare size={44} className="text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500">No inquiries yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {contacts.map((c) => (
            <div key={c.id} className="bg-white rounded-xl border border-slate-200 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-bold text-[#0d2440] mb-1">{c.subject || "General Inquiry"}</h3>
                  <p className="text-xs text-slate-400 flex items-center gap-1"><Clock size={12} /> {fmt(c.created_at)}</p>
                </div>
                <button onClick={() => remove(c.id)} className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:border-rose-300 transition-colors">
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="grid sm:grid-cols-3 gap-3 text-sm mb-3">
                <span className="flex items-center gap-2 text-slate-600"><strong className="text-[#0d2440]">{c.name}</strong></span>
                <a href={`mailto:${c.email}`} className="flex items-center gap-2 text-slate-600 hover:text-[#1e5fa8] truncate"><Mail size={15} className="text-slate-400" /> {c.email}</a>
                {c.phone && <a href={`tel:${c.phone}`} className="flex items-center gap-2 text-slate-600 hover:text-[#1e5fa8]"><Phone size={15} className="text-slate-400" /> {c.phone}</a>}
                {c.company && <span className="flex items-center gap-2 text-slate-600"><Building2 size={15} className="text-slate-400" /> {c.company}</span>}
              </div>
              <p className="text-sm text-slate-600 bg-slate-50 rounded-lg p-3.5 leading-relaxed">{c.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminContacts;
