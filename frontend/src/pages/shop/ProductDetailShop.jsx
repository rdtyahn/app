import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ChevronRight, Minus, Plus, ShoppingCart, Check, CheckCircle2, Truck, ShieldCheck, Package } from "lucide-react";
import api from "../../lib/api";
import { useCart } from "../../context/CartContext";
import { formatPrice, SHOP_CATEGORY_LABELS } from "../../lib/format";
import ShopProductCard from "../../components/shop/ShopProductCard";

const ProductDetailShop = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    setQty(1);
    setAdded(false);
    api.get(`/shop/products/${slug}`)
      .then(async (r) => {
        setProduct(r.data);
        const rel = await api.get("/shop/products", { params: { category: r.data.category } });
        setRelated(rel.data.filter((p) => p.slug !== r.data.slug).slice(0, 4));
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleAdd = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const buyNow = () => {
    addItem(product, qty);
    navigate("/cart");
  };

  if (loading) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 py-20">
        <div className="animate-pulse grid lg:grid-cols-2 gap-12">
          <div className="aspect-square bg-slate-100 rounded-xl" />
          <div className="space-y-4">
            <div className="h-8 bg-slate-100 rounded w-3/4" />
            <div className="h-4 bg-slate-100 rounded w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 py-24 text-center">
        <Package size={48} className="text-slate-300 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-[#0d2b3e] mb-2">Product not found</h1>
        <Link to="/shop" className="text-[#1b7ba0] font-semibold">Back to shop</Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <div className="max-w-[1280px] mx-auto px-5 py-8">
        <nav className="flex items-center gap-1.5 text-sm text-slate-500 mb-6">
          <Link to="/" className="hover:text-[#1b7ba0]">Home</Link>
          <ChevronRight size={14} />
          <Link to="/shop" className="hover:text-[#1b7ba0]">Shop</Link>
          <ChevronRight size={14} />
          <Link to={`/shop?category=${product.category}`} className="hover:text-[#1b7ba0]">
            {SHOP_CATEGORY_LABELS[product.category]}
          </Link>
          <ChevronRight size={14} />
          <span className="text-[#0d2b3e] font-medium truncate">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="bg-slate-50 rounded-xl overflow-hidden aspect-square border border-slate-100">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>

          {/* Info */}
          <div>
            <span className="text-xs font-semibold tracking-wide text-[#1b7ba0] uppercase">
              {SHOP_CATEGORY_LABELS[product.category]}
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#0d2b3e] leading-tight mt-2 mb-3">
              {product.name}
            </h1>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-3xl font-extrabold text-[#0d2b3e]">{formatPrice(product.price)}</span>
              {product.in_stock ? (
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                  <CheckCircle2 size={14} /> In Stock
                </span>
              ) : (
                <span className="text-sm font-semibold text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-full">Out of Stock</span>
              )}
            </div>
            <p className="text-slate-600 leading-relaxed mb-6">{product.description}</p>

            {product.features?.length > 0 && (
              <ul className="grid sm:grid-cols-2 gap-2.5 mb-7">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                    <Check size={17} className="text-[#1b7ba0] mt-0.5 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
            )}

            {/* Qty + actions */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <div className="flex items-center border border-slate-300 rounded-lg">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-11 h-11 flex items-center justify-center text-slate-500 hover:text-[#0d2b3e]">
                  <Minus size={16} />
                </button>
                <span className="w-10 text-center font-semibold text-[#0d2b3e]">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="w-11 h-11 flex items-center justify-center text-slate-500 hover:text-[#0d2b3e]">
                  <Plus size={16} />
                </button>
              </div>
              <button
                onClick={handleAdd}
                className={`flex-1 min-w-[160px] flex items-center justify-center gap-2 font-semibold px-6 py-3 rounded-lg transition-colors ${
                  added ? "bg-emerald-600 text-white" : "bg-[#1b7ba0] hover:bg-[#146283] text-white"
                }`}
              >
                {added ? <Check size={18} /> : <ShoppingCart size={18} />}
                {added ? "Added to Cart" : "Add to Cart"}
              </button>
              <button onClick={buyNow} className="flex-1 min-w-[140px] border-2 border-[#0d2b3e] text-[#0d2b3e] font-semibold px-6 py-3 rounded-lg hover:bg-[#0d2b3e] hover:text-white transition-colors">
                Buy Now
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-2.5 text-sm text-slate-600">
                <Truck size={18} className="text-[#1b7ba0]" /> Free shipping over $500
              </div>
              <div className="flex items-center gap-2.5 text-sm text-slate-600">
                <ShieldCheck size={18} className="text-[#1b7ba0]" /> Professional-grade warranty
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-extrabold text-[#0d2b3e] mb-6">You May Also Like</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => <ShopProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailShop;
