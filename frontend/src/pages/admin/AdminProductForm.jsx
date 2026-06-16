import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft, Plus, Trash2, Upload, X, Loader2, Save } from "lucide-react";
import api from "../../lib/api";
import { CATEGORY_META, CATEGORY_ORDER } from "../../data/categories";

const emptyProduct = {
  title: "", category: "food-ingredient", sku: "", short_description: "",
  description: "", specs: [], stock_status: "in_stock", featured: false, images: [],
};

const AdminProductForm = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyProduct);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isEdit) {
      api.get("/admin/products")
        .then((r) => {
          const p = r.data.find((x) => x.id === id);
          if (p) setForm(p);
        })
        .finally(() => setLoading(false));
    }
  }, [id, isEdit]);

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const addSpec = () => set("specs", [...form.specs, { label: "", value: "" }]);
  const updateSpec = (i, key, val) => {
    const next = [...form.specs];
    next[i] = { ...next[i], [key]: val };
    set("specs", next);
  };
  const removeSpec = (i) => set("specs", form.specs.filter((_, idx) => idx !== i));

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      if (file.size > 3 * 1024 * 1024) {
        setError("Each image must be under 3MB.");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => set("images", [...(form.images || []), reader.result]);
      reader.readAsDataURL(file);
    });
  };
  const [imgUrl, setImgUrl] = useState("");
  const addImageUrl = () => {
    if (imgUrl.trim()) {
      set("images", [...(form.images || []), imgUrl.trim()]);
      setImgUrl("");
    }
  };
  const removeImage = (i) => set("images", form.images.filter((_, idx) => idx !== i));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    const payload = {
      title: form.title, category: form.category, sku: form.sku,
      short_description: form.short_description, description: form.description,
      specs: form.specs.filter((s) => s.label && s.value),
      stock_status: form.stock_status, featured: form.featured, images: form.images || [],
    };
    try {
      if (isEdit) await api.put(`/admin/products/${id}`, payload);
      else await api.post("/admin/products", payload);
      navigate("/admin/products");
    } catch (e) {
      setError("Failed to save. Please check all required fields.");
      setSaving(false);
    }
  };

  if (loading) return <div className="py-20 text-center text-slate-400"><Loader2 className="animate-spin mx-auto" /></div>;

  const inputCls = "w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-[#1e5fa8] text-sm";
  const labelCls = "block text-sm font-semibold text-[#0d2440] mb-1.5";

  return (
    <div className="max-w-3xl">
      <Link to="/admin/products" className="inline-flex items-center gap-2 text-slate-500 hover:text-[#1e5fa8] text-sm mb-5 transition-colors">
        <ArrowLeft size={16} /> Back to products
      </Link>
      <h1 className="text-2xl font-extrabold text-[#0d2440] mb-6">{isEdit ? "Edit Product" : "Add New Product"}</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic info */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <h2 className="font-bold text-[#0d2440]">Basic Information</h2>
          <div>
            <label className={labelCls}>Product Title *</label>
            <input value={form.title} onChange={(e) => set("title", e.target.value)} required className={inputCls} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Category *</label>
              <select value={form.category} onChange={(e) => set("category", e.target.value)} className={`${inputCls} bg-white`}>
                {CATEGORY_ORDER.map((slug) => <option key={slug} value={slug}>{CATEGORY_META[slug].name}</option>)}
              </select>
            </div>
            <div>
              <label className={labelCls}>SKU</label>
              <input value={form.sku} onChange={(e) => set("sku", e.target.value)} className={inputCls} />
            </div>
          </div>
          <div>
            <label className={labelCls}>Short Description</label>
            <input value={form.short_description} onChange={(e) => set("short_description", e.target.value)} className={inputCls} placeholder="Brief summary shown on product cards" />
          </div>
          <div>
            <label className={labelCls}>Full Description</label>
            <textarea value={form.description} onChange={(e) => set("description", e.target.value)} rows={4} className={`${inputCls} resize-none`} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4 items-end">
            <div>
              <label className={labelCls}>Stock Status</label>
              <select value={form.stock_status} onChange={(e) => set("stock_status", e.target.value)} className={`${inputCls} bg-white`}>
                <option value="in_stock">In Stock</option>
                <option value="out_of_stock">Out of Stock</option>
                <option value="made_to_order">Made to Order</option>
              </select>
            </div>
            <label className="flex items-center gap-2.5 py-2.5 cursor-pointer">
              <input type="checkbox" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} className="w-4 h-4 accent-[#1e5fa8]" />
              <span className="text-sm font-medium text-slate-700">Mark as featured product</span>
            </label>
          </div>
        </div>

        {/* Images */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <h2 className="font-bold text-[#0d2440]">Product Images</h2>
          <div className="flex flex-wrap gap-3">
            {(form.images || []).map((img, i) => (
              <div key={i} className="relative w-24 h-24 rounded-lg overflow-hidden border border-slate-200 group">
                <img src={img} alt="" className="w-full h-full object-cover" />
                <button type="button" onClick={() => removeImage(i)} className="absolute top-1 right-1 w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <X size={14} />
                </button>
              </div>
            ))}
            <label className="w-24 h-24 rounded-lg border-2 border-dashed border-slate-300 flex flex-col items-center justify-center cursor-pointer hover:border-[#1e5fa8] hover:bg-slate-50 transition-colors text-slate-400">
              <Upload size={20} />
              <span className="text-[11px] mt-1 font-medium">Upload</span>
              <input type="file" accept="image/*" multiple onChange={handleImageUpload} className="hidden" />
            </label>
          </div>
          <div className="flex gap-2">
            <input value={imgUrl} onChange={(e) => setImgUrl(e.target.value)} placeholder="Or paste an image URL" className={inputCls} />
            <button type="button" onClick={addImageUrl} className="px-4 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 whitespace-nowrap">Add URL</button>
          </div>
          <p className="text-xs text-slate-400">Upload images (max 3MB each) or add by URL. First image is the main photo.</p>
        </div>

        {/* Specs */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-[#0d2440]">Technical Specifications</h2>
            <button type="button" onClick={addSpec} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e5fa8]">
              <Plus size={16} /> Add Spec
            </button>
          </div>
          {form.specs.length === 0 && <p className="text-sm text-slate-400">No specifications added yet.</p>}
          <div className="space-y-3">
            {form.specs.map((s, i) => (
              <div key={i} className="flex gap-3 items-center">
                <input value={s.label} onChange={(e) => updateSpec(i, "label", e.target.value)} placeholder="Label (e.g. Material)" className={inputCls} />
                <input value={s.value} onChange={(e) => updateSpec(i, "value", e.target.value)} placeholder="Value (e.g. Stainless Steel)" className={inputCls} />
                <button type="button" onClick={() => removeSpec(i)} className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:border-rose-300 shrink-0">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {error && <p className="text-sm text-rose-600">{error}</p>}
        <div className="flex gap-3">
          <button type="submit" disabled={saving} className="inline-flex items-center gap-2 bg-[#1e5fa8] hover:bg-[#16487f] text-white font-semibold px-7 py-3 rounded-lg transition-colors disabled:opacity-60">
            {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={17} />}
            {saving ? "Saving..." : isEdit ? "Update Product" : "Create Product"}
          </button>
          <Link to="/admin/products" className="px-7 py-3 rounded-lg border border-slate-200 font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</Link>
        </div>
      </form>
    </div>
  );
};

export default AdminProductForm;
