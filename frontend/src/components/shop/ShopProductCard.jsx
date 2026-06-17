import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Check } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { formatPrice, SHOP_CATEGORY_LABELS } from "../../lib/format";

const ShopProductCard = ({ product }) => {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <Link
      to={`/shop/${product.slug}`}
      className="group bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-xl hover:border-[#1b7ba0]/30 transition-all duration-300 flex flex-col"
    >
      <div className="relative aspect-square bg-slate-50 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.featured && (
          <span className="absolute top-3 left-3 bg-[#0d2b3e] text-white text-[10px] font-semibold tracking-wider px-2.5 py-1 rounded-full uppercase">
            Featured
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <span className="text-[11px] font-semibold tracking-wide text-[#1b7ba0] uppercase mb-1.5">
          {SHOP_CATEGORY_LABELS[product.category]}
        </span>
        <h3 className="font-bold text-[#0d2b3e] leading-snug mb-2 group-hover:text-[#1b7ba0] transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 mb-4">
          {product.short_description}
        </p>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-lg font-extrabold text-[#0d2b3e]">{formatPrice(product.price)}</span>
          <button
            onClick={handleAdd}
            className={`flex items-center gap-1.5 text-sm font-semibold px-3.5 py-2 rounded-md transition-colors ${
              added
                ? "bg-emerald-600 text-white"
                : "bg-[#1b7ba0] hover:bg-[#146283] text-white"
            }`}
          >
            {added ? <Check size={16} /> : <Plus size={16} />}
            {added ? "Added" : "Add"}
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ShopProductCard;
