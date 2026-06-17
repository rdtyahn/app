import React, { useState } from "react";
import { useNavigate, Link, Navigate } from "react-router-dom";
import { Lock, Loader2, ArrowLeft, CheckCircle2, CreditCard } from "lucide-react";
import api from "../../lib/api";
import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../lib/format";

const SHIPPING_FLAT = 25;
const FREE_THRESHOLD = 500;
const TAX_RATE = 0.08;

const Checkout = () => {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "", email: "", phone: "",
    address: "", city: "", state: "", zip: "", country: "United States", notes: "",
  });

  const shipping = subtotal >= FREE_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FLAT;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;

  if (items.length === 0) return <Navigate to="/shop" replace />;

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const canContinue = form.name && form.email && form.address && form.city && form.state && form.zip;

  const placeOrder = async () => {
    setSubmitting(true);
    setError("");
    try {
      const res = await api.post("/shop/orders", {
        items: items.map((i) => ({ slug: i.slug, quantity: i.quantity })),
        customer: { name: form.name, email: form.email, phone: form.phone },
        shipping: {
          address: form.address, city: form.city, state: form.state,
          zip: form.zip, country: form.country,
        },
        notes: form.notes,
      });
      clearCart();
      navigate(`/order/${res.data.order_number}`);
    } catch (e) {
      setError("We couldn't place your order. Please review your details and try again.");
      setSubmitting(false);
    }
  };

  const inputCls = "w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-[#1b7ba0] text-sm";
  const labelCls = "block text-sm font-semibold text-[#0d2b3e] mb-1.5";

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-[1280px] mx-auto px-5 py-10">
        <Link to="/cart" className="inline-flex items-center gap-2 text-slate-500 hover:text-[#0d2b3e] text-sm mb-5">
          <ArrowLeft size={16} /> Back to cart
        </Link>
        <h1 className="text-3xl font-extrabold text-[#0d2b3e] mb-2">Checkout</h1>

        {/* Steps */}
        <div className="flex items-center gap-3 mb-8 text-sm">
          {["Shipping", "Review"].map((label, i) => {
            const n = i + 1;
            return (
              <div key={label} className="flex items-center gap-3">
                <span className={`flex items-center gap-2 font-semibold ${step >= n ? "text-[#1b7ba0]" : "text-slate-400"}`}>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= n ? "bg-[#1b7ba0] text-white" : "bg-slate-200 text-slate-500"}`}>{n}</span>
                  {label}
                </span>
                {i === 0 && <span className="w-10 h-px bg-slate-300" />}
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">
          <div className="bg-white rounded-xl border border-slate-200 p-6 lg:p-8">
            {step === 1 ? (
              <>
                <h2 className="font-bold text-[#0d2b3e] text-lg mb-5">Contact & Shipping</h2>
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Full Name *" value={form.name} onChange={(v) => set("name", v)} cls={inputCls} labelCls={labelCls} />
                    <Field label="Email *" type="email" value={form.email} onChange={(v) => set("email", v)} cls={inputCls} labelCls={labelCls} />
                  </div>
                  <Field label="Phone" value={form.phone} onChange={(v) => set("phone", v)} cls={inputCls} labelCls={labelCls} />
                  <Field label="Address *" value={form.address} onChange={(v) => set("address", v)} cls={inputCls} labelCls={labelCls} />
                  <div className="grid sm:grid-cols-3 gap-4">
                    <Field label="City *" value={form.city} onChange={(v) => set("city", v)} cls={inputCls} labelCls={labelCls} />
                    <Field label="State *" value={form.state} onChange={(v) => set("state", v)} cls={inputCls} labelCls={labelCls} />
                    <Field label="ZIP *" value={form.zip} onChange={(v) => set("zip", v)} cls={inputCls} labelCls={labelCls} />
                  </div>
                  <Field label="Country" value={form.country} onChange={(v) => set("country", v)} cls={inputCls} labelCls={labelCls} />
                  <div>
                    <label className={labelCls}>Order Notes</label>
                    <textarea value={form.notes} onChange={(e) => set("notes", e.target.value)} rows={3} className={`${inputCls} resize-none`} placeholder="Delivery instructions (optional)" />
                  </div>
                </div>
                <button
                  disabled={!canContinue}
                  onClick={() => setStep(2)}
                  className="mt-6 w-full bg-[#1b7ba0] hover:bg-[#146283] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-lg transition-colors"
                >
                  Continue to Review
                </button>
              </>
            ) : (
              <>
                <h2 className="font-bold text-[#0d2b3e] text-lg mb-5">Review Your Order</h2>
                <div className="bg-slate-50 rounded-lg p-4 mb-5">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Ship To</p>
                  <p className="font-semibold text-[#0d2b3e]">{form.name}</p>
                  <p className="text-sm text-slate-600">{form.address}, {form.city}, {form.state} {form.zip}</p>
                  <p className="text-sm text-slate-600">{form.country}</p>
                  <p className="text-sm text-slate-600 mt-1">{form.email}{form.phone ? ` \u00b7 ${form.phone}` : ""}</p>
                  <button onClick={() => setStep(1)} className="text-[#1b7ba0] text-sm font-semibold mt-2">Edit</button>
                </div>

                <div className="divide-y divide-slate-100 mb-5">
                  {items.map((i) => (
                    <div key={i.slug} className="flex items-center gap-3 py-3">
                      <div className="w-14 h-14 rounded-lg overflow-hidden bg-slate-50 shrink-0">
                        <img src={i.image} alt={i.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-[#0d2b3e] text-sm truncate">{i.name}</p>
                        <p className="text-xs text-slate-500">Qty {i.quantity}</p>
                      </div>
                      <span className="font-semibold text-[#0d2b3e] text-sm">{formatPrice(i.price * i.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-50 rounded-lg p-3.5 mb-5">
                  <CreditCard size={18} className="text-[#1b7ba0]" />
                  Demo checkout &mdash; no payment is collected. Your order will be confirmed instantly.
                </div>

                {error && <p className="text-sm text-rose-600 mb-3">{error}</p>}
                <button
                  onClick={placeOrder}
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 bg-[#0d2b3e] hover:bg-[#16384f] text-white font-semibold py-3.5 rounded-lg transition-colors disabled:opacity-60"
                >
                  {submitting ? <Loader2 size={18} className="animate-spin" /> : <Lock size={17} />}
                  {submitting ? "Placing Order..." : `Place Order \u00b7 ${formatPrice(total)}`}
                </button>
              </>
            )}
          </div>

          {/* Summary */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 lg:sticky lg:top-28">
            <h2 className="font-bold text-[#0d2b3e] mb-5">Summary</h2>
            <div className="space-y-3 text-sm">
              <Row label={`Subtotal (${items.length})`} value={formatPrice(subtotal)} />
              <Row label="Shipping" value={shipping === 0 ? "Free" : formatPrice(shipping)} />
              <Row label="Tax (8%)" value={formatPrice(tax)} />
            </div>
            <div className="border-t border-slate-100 mt-4 pt-4 flex items-center justify-between">
              <span className="font-bold text-[#0d2b3e]">Total</span>
              <span className="text-2xl font-extrabold text-[#0d2b3e]">{formatPrice(total)}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400 mt-4">
              <Lock size={13} /> Secure, encrypted checkout
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Field = ({ label, value, onChange, type = "text", cls, labelCls }) => (
  <div>
    <label className={labelCls}>{label}</label>
    <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className={cls} />
  </div>
);

const Row = ({ label, value }) => (
  <div className="flex items-center justify-between text-slate-600">
    <span>{label}</span>
    <span className="font-semibold text-[#0d2b3e]">{value}</span>
  </div>
);

export default Checkout;
