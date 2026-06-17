import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { CheckCircle2, Package, Loader2, ArrowRight } from "lucide-react";
import api from "../../lib/api";
import { formatPrice } from "../../lib/format";

const OrderConfirmation = () => {
  const { orderNumber } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    api.get(`/shop/orders/${orderNumber}`)
      .then((r) => setOrder(r.data))
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));
  }, [orderNumber]);

  if (loading) {
    return <div className="py-24 text-center"><Loader2 className="animate-spin mx-auto text-[#1b7ba0]" size={32} /></div>;
  }

  if (!order) {
    return (
      <div className="max-w-[700px] mx-auto px-5 py-24 text-center">
        <Package size={48} className="text-slate-300 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-[#0d2b3e] mb-2">Order not found</h1>
        <Link to="/shop" className="text-[#1b7ba0] font-semibold">Back to shop</Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-[760px] mx-auto px-5 py-14">
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 size={40} className="text-emerald-600" />
          </div>
          <h1 className="text-3xl font-extrabold text-[#0d2b3e] mb-2">Thank you for your order!</h1>
          <p className="text-slate-500">
            A confirmation has been sent to <strong className="text-[#0d2b3e]">{order.customer.email}</strong>.
          </p>
          <p className="mt-3 inline-block bg-white border border-slate-200 rounded-full px-4 py-1.5 text-sm font-semibold text-[#0d2b3e]">
            Order #{order.order_number}
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="p-6">
            <h2 className="font-bold text-[#0d2b3e] mb-4">Order Details</h2>
            <div className="divide-y divide-slate-100">
              {order.items.map((i) => (
                <div key={i.slug} className="flex items-center gap-4 py-3">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-50 shrink-0">
                    <img src={i.image} alt={i.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[#0d2b3e] text-sm">{i.name}</p>
                    <p className="text-xs text-slate-500">Qty {i.quantity} &middot; {formatPrice(i.price)}</p>
                  </div>
                  <span className="font-semibold text-[#0d2b3e] text-sm">{formatPrice(i.price * i.quantity)}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-50 p-6 grid sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Shipping To</p>
              <p className="font-semibold text-[#0d2b3e]">{order.customer.name}</p>
              <p className="text-sm text-slate-600">{order.shipping.address}</p>
              <p className="text-sm text-slate-600">{order.shipping.city}, {order.shipping.state} {order.shipping.zip}</p>
              <p className="text-sm text-slate-600">{order.shipping.country}</p>
            </div>
            <div className="space-y-2 text-sm">
              <Row label="Subtotal" value={formatPrice(order.subtotal)} />
              <Row label="Shipping" value={order.shipping_cost === 0 ? "Free" : formatPrice(order.shipping_cost)} />
              <Row label="Tax" value={formatPrice(order.tax)} />
              <div className="border-t border-slate-200 pt-2 flex items-center justify-between">
                <span className="font-bold text-[#0d2b3e]">Total</span>
                <span className="text-xl font-extrabold text-[#0d2b3e]">{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <Link to="/shop" className="inline-flex items-center gap-2 bg-[#1b7ba0] hover:bg-[#146283] text-white font-semibold px-7 py-3 rounded-lg transition-colors">
            Continue Shopping <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
};

const Row = ({ label, value }) => (
  <div className="flex items-center justify-between text-slate-600">
    <span>{label}</span>
    <span className="font-semibold text-[#0d2b3e]">{value}</span>
  </div>
);

export default OrderConfirmation;
