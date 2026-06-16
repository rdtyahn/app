import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft, CheckCircle2, Send, Loader2, ChevronRight, Package,
} from "lucide-react";
import api from "../lib/api";
import { CATEGORY_META, STOCK_LABELS } from "../data/categories";
import ProductCard from "../components/ProductCard";

const emptyForm = { name: "", company: "", email: "", phone: "", quantity: "", message: "" };

const ProductDetail = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    setSubmitted(false);
    setActiveImg(0);
    api.get(`/products/${slug}`)
      .then(async (r) => {
        setProduct(r.data);
        const rel = await api.get("/products", { params: { category: r.data.category } });
        setRelated(rel.data.filter((p) => p.id !== r.data.id).slice(0, 4));
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await api.post("/quotes", {
        ...form,
        product_id: product.id,
        product_title: product.title,
      });
      setSubmitted(true);
      setForm(emptyForm);
    } catch (e) {
      setError("Something went wrong. Please check your details and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 py-20">
        <div className="animate-pulse grid lg:grid-cols-2 gap-10">
          <div className="h-96 bg-slate-100 rounded-xl" />
          <div className="space-y-4">
            <div className="h-8 bg-slate-100 rounded w-3/4" />
            <div className="h-4 bg-slate-100 rounded w-full" />
            <div className="h-4 bg-slate-100 rounded w-5/6" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 py-24 text-center">
        <Package size={48} className="text-slate-300 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-[#0d2440] mb-2">Product not found</h1>
        <Link to="/products" className="text-[#1e5fa8] font-semibold">Back to catalog</Link>
      </div>
    );
  }

  const cat = CATEGORY_META[product.category];
  const stock = STOCK_LABELS[product.stock_status] || STOCK_LABELS.in_stock;

  return (
    <div className="bg-slate-50">
      <div className="max-w-[1280px] mx-auto px-5 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-slate-500 mb-6">
          <Link to="/" className="hover:text-[#1e5fa8]">Home</Link>
          <ChevronRight size={14} />
          <Link to="/products" className="hover:text-[#1e5fa8]">Products</Link>
          <ChevronRight size={14} />
          <Link to={`/products?category=${product.category}`} className="hover:text-[#1e5fa8]">{cat?.short}</Link>
          <ChevronRight size={14} />
          <span className="text-[#0d2440] font-medium truncate">{product.title}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Gallery */}
          <div>
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden aspect-[4/3] flex items-center justify-center">
              <img src={product.images?.[activeImg]} alt={product.title} className="w-full h-full object-cover" />
            </div>
            {product.images?.length > 1 && (
              <div className="flex gap-3 mt-4">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      activeImg === i ? "border-[#1e5fa8]" : "border-slate-200"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-semibold tracking-wide text-[#1e5fa8] uppercase">{cat?.name}</span>
              <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${stock.className}`}>{stock.label}</span>
            </div>
            <h1 className="text-3xl font-extrabold text-[#0d2440] leading-tight mb-3">{product.title}</h1>
            {product.sku && <p className="text-sm text-slate-400 mb-4">SKU: {product.sku}</p>}
            <p className="text-slate-600 leading-relaxed mb-6">{product.description || product.short_description}</p>

            <a href="#quote" className="inline-flex items-center gap-2 bg-[#1e5fa8] hover:bg-[#16487f] text-white font-semibold px-7 py-3.5 rounded-lg transition-colors">
              Request a Quote <Send size={17} />
            </a>
          </div>
        </div>

        {/* Specs */}
        {product.specs?.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-extrabold text-[#0d2440] mb-5">Technical Specifications</h2>
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <table className="w-full">
                <tbody>
                  {product.specs.map((s, i) => (
                    <tr key={i} className={i % 2 ? "bg-slate-50" : "bg-white"}>
                      <td className="py-4 px-6 font-semibold text-[#0d2440] w-1/3 border-b border-slate-100">{s.label}</td>
                      <td className="py-4 px-6 text-slate-600 border-b border-slate-100">{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Quote form */}
        <div id="quote" className="mt-12 scroll-mt-28">
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden grid lg:grid-cols-[1fr_1.3fr]">
            <div className="bg-[#0d2440] p-8 lg:p-10 text-white">
              <h2 className="text-2xl font-extrabold mb-4">Request a Quote</h2>
              <p className="text-white/60 leading-relaxed mb-6">
                Tell us your requirements for <strong className="text-white">{product.title}</strong> and our
                team will respond with competitive pricing and availability within 24 hours.
              </p>
              <ul className="space-y-3">
                {["Competitive volume pricing", "Fast 24-hour response", "Dedicated account manager"].map((i) => (
                  <li key={i} className="flex items-center gap-2.5 text-white/80 text-sm">
                    <CheckCircle2 size={18} className="text-[#7fb2e8]" /> {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-8 lg:p-10">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-4">
                    <CheckCircle2 size={32} className="text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0d2440] mb-2">Quote Request Sent!</h3>
                  <p className="text-slate-500 max-w-sm">Thank you. Our team will get back to you within 24 hours with pricing details.</p>
                  <button onClick={() => setSubmitted(false)} className="mt-6 text-[#1e5fa8] font-semibold">Submit another request</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Full Name *" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
                    <Field label="Company" value={form.company} onChange={(v) => setForm({ ...form, company: v })} />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Email *" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
                    <Field label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
                  </div>
                  <Field label="Quantity / Volume" value={form.quantity} onChange={(v) => setForm({ ...form, quantity: v })} placeholder="e.g. 10 metric tons" />
                  <div>
                    <label className="block text-sm font-semibold text-[#0d2440] mb-1.5">Message</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={3}
                      placeholder="Additional requirements or questions..."
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-[#1e5fa8] text-sm resize-none"
                    />
                  </div>
                  {error && <p className="text-sm text-rose-600">{error}</p>}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 bg-[#1e5fa8] hover:bg-[#16487f] text-white font-semibold py-3.5 rounded-lg transition-colors disabled:opacity-60"
                  >
                    {submitting ? <Loader2 size={18} className="animate-spin" /> : <Send size={17} />}
                    {submitting ? "Sending..." : "Submit Quote Request"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-extrabold text-[#0d2440]">Related Products</h2>
              <Link to={`/products?category=${product.category}`} className="text-[#1e5fa8] font-semibold flex items-center gap-1">
                View all <ArrowLeft size={16} className="rotate-180" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Field = ({ label, value, onChange, type = "text", required, placeholder }) => (
  <div>
    <label className="block text-sm font-semibold text-[#0d2440] mb-1.5">{label}</label>
    <input
      type={type}
      value={value}
      required={required}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-[#1e5fa8] text-sm"
    />
  </div>
);

export default ProductDetail;
