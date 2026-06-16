import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ImageOff } from "lucide-react";
import { CATEGORY_META, STOCK_LABELS } from "../data/categories";

const ProductCard = ({ product }) => {
  const cat = CATEGORY_META[product.category];
  const stock = STOCK_LABELS[product.stock_status] || STOCK_LABELS.in_stock;
  const img = product.images && product.images[0];

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-[#1e5fa8]/30 transition-all duration-300 flex flex-col"
    >
      <div className="relative h-52 bg-slate-100 overflow-hidden">
        {img ? (
          <img
            src={img}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-300">
            <ImageOff size={40} />
          </div>
        )}
        <span className={`absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${stock.className}`}>
          {stock.label}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        {cat && (
          <span className="text-[11px] font-semibold tracking-wide text-[#1e5fa8] uppercase mb-2">
            {cat.short}
          </span>
        )}
        <h3 className="font-bold text-[#0d2440] leading-snug mb-2 group-hover:text-[#1e5fa8] transition-colors">
          {product.title}
        </h3>
        <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 mb-4">
          {product.short_description}
        </p>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xs text-slate-400 font-medium">{product.sku}</span>
          <span className="flex items-center gap-1 text-sm font-semibold text-[#1e5fa8]">
            View Details
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
