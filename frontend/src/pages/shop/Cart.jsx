import React from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../lib/format";

const SHIPPING_FLAT = 25;
const FREE_THRESHOLD = 500;
const TAX_RATE = 0.08;

const Cart = () => {
  const { items, updateQty, removeItem, subtotal } = useCart();
  const shipping = subtotal >= FREE_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FLAT;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 py-24 text-center">
        <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-5">
          <ShoppingBag size={34} className="text-slate-400" />
        </div>
        <h1 className="text-2xl font-extrabold text-[#0d2b3e] mb-2">Your cart is empty</h1>
        <p className="text-slate-500 mb-7">Explore the collection and add your essentials.</p>
        <Link to="/shop" className="inline-flex items-center gap-2 bg-[#1b7ba0] hover:bg-[#146283] text-white font-semibold px-7 py-3 rounded-lg transition-colors">
          Browse the Shop <ArrowRight size={18} />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-[1280px] mx-auto px-5 py-10">
        <h1 className="text-3xl font-extrabold text-[#0d2b3e] mb-8">Shopping Cart</h1>
        <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">
          {/* Items */}
          <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
            {items.map((item) => (
              <div key={item.slug} className="flex gap-4 p-5">
                <Link to={`/shop/${item.slug}`} className="w-24 h-24 rounded-lg overflow-hidden bg-slate-50 shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/shop/${item.slug}`} className="font-bold text-[#0d2b3e] hover:text-[#1b7ba0] transition-colors">
                    {item.name}
                  </Link>
                  <p className="text-sm text-slate-500 mt-1">{formatPrice(item.price)} each</p>
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center border border-slate-300 rounded-lg">
                      <button onClick={() => updateQty(item.slug, item.quantity - 1)} className="w-9 h-9 flex items-center justify-center text-slate-500 hover:text-[#0d2b3e]">
                        <Minus size={15} />
                      </button>
                      <span className="w-9 text-center font-semibold text-[#0d2b3e] text-sm">{item.quantity}</span>
                      <button onClick={() => updateQty(item.slug, item.quantity + 1)} className="w-9 h-9 flex items-center justify-center text-slate-500 hover:text-[#0d2b3e]">
                        <Plus size={15} />
                      </button>
                    </div>
                    <button onClick={() => removeItem(item.slug)} className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-rose-600 transition-colors">
                      <Trash2 size={15} /> Remove
                    </button>
                  </div>
                </div>
                <div className="text-right font-extrabold text-[#0d2b3e]">
                  {formatPrice(item.price * item.quantity)}
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 lg:sticky lg:top-28">
            <h2 className="font-bold text-[#0d2b3e] text-lg mb-5">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <Row label="Subtotal" value={formatPrice(subtotal)} />
              <Row label="Shipping" value={shipping === 0 ? "Free" : formatPrice(shipping)} />
              <Row label="Tax (8%)" value={formatPrice(tax)} />
              {shipping > 0 && (
                <p className="text-xs text-slate-400">Add {formatPrice(FREE_THRESHOLD - subtotal)} more for free shipping.</p>
              )}
            </div>
            <div className="border-t border-slate-100 mt-4 pt-4 flex items-center justify-between">
              <span className="font-bold text-[#0d2b3e]">Total</span>
              <span className="text-2xl font-extrabold text-[#0d2b3e]">{formatPrice(total)}</span>
            </div>
            <Link to="/checkout" className="mt-6 w-full flex items-center justify-center gap-2 bg-[#1b7ba0] hover:bg-[#146283] text-white font-semibold py-3.5 rounded-lg transition-colors">
              Proceed to Checkout <ArrowRight size={18} />
            </Link>
            <Link to="/shop" className="mt-3 w-full flex items-center justify-center gap-2 text-slate-500 hover:text-[#0d2b3e] text-sm font-medium">
              <ArrowLeft size={15} /> Continue Shopping
            </Link>
          </div>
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

export default Cart;
