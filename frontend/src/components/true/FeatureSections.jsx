import React from "react";
import { ArrowRight, Snowflake } from "lucide-react";
import { customizeSection, warrantySection } from "../../data/trueData";

export const CustomizeSpace = () => (
  <section className="py-16 bg-white">
    <div className="max-w-[1480px] mx-auto px-5 grid lg:grid-cols-2 gap-12 items-center">
      <div className="overflow-hidden rounded-md shadow-lg group order-2 lg:order-1">
        <img
          src={customizeSection.image}
          alt="Custom finishes"
          className="w-full h-[440px] object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>
      <div className="lg:pl-8 order-1 lg:order-2">
        <h2 className="text-[#0d2b3e] font-extrabold text-4xl mb-6">{customizeSection.title}</h2>
        <p className="text-[#5a6670] leading-relaxed text-lg mb-8 max-w-lg">{customizeSection.text}</p>
        <a
          href="#"
          className="group inline-flex items-center gap-2 bg-[#1b7ba0] hover:bg-[#146283] text-white font-semibold px-7 py-3 rounded-sm transition-colors"
        >
          {customizeSection.cta}
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </div>
  </section>
);

// Original 7/7/7 warranty badge (custom designed, not a copy of any brand asset)
const WarrantyBadge = () => (
  <div className="absolute bottom-5 right-5 md:bottom-8 md:right-0 bg-[#1b7ba0] text-white rounded-lg shadow-xl overflow-hidden">
    <div className="flex">
      {["Labor", "Parts", "Compressor"].map((label, i) => (
        <div
          key={label}
          className={`px-4 py-3 text-center ${i < 2 ? "border-r border-white/25" : ""}`}
        >
          <div className="text-2xl font-extrabold leading-none">7</div>
          <div className="text-[9px] tracking-wider opacity-80">YEAR</div>
          <div className="text-[10px] font-semibold mt-1">{label}</div>
        </div>
      ))}
    </div>
    <div className="bg-[#0d2b3e] text-center py-1.5 text-xs font-bold tracking-[0.2em]">WARRANTY</div>
  </div>
);

export const Warranty = () => (
  <section className="py-16 bg-[#f4f6f7]">
    <div className="max-w-[1280px] mx-auto px-5 grid lg:grid-cols-2 gap-12 items-center">
      <div className="relative flex justify-center">
        <img
          src={warrantySection.image}
          alt="7 year warranty refrigerator"
          className="w-full max-w-[460px] rounded-md object-cover"
        />
        <WarrantyBadge />
      </div>
      <div className="text-center lg:text-left">
        <div className="flex items-center gap-2 justify-center lg:justify-start mb-3">
          <Snowflake size={18} className="text-[#1b7ba0]" />
          <p className="text-[#5a6670] uppercase tracking-wider text-sm font-semibold">
            {warrantySection.eyebrow}
          </p>
        </div>
        <h2 className="text-[#0d2b3e] font-extrabold text-4xl mb-5">{warrantySection.title}</h2>
        <div className="w-24 h-[2px] bg-[#1b7ba0] mb-6 mx-auto lg:mx-0" />
        <p className="text-[#5a6670] leading-relaxed text-lg mb-6 max-w-lg mx-auto lg:mx-0">
          {warrantySection.text}
        </p>
        <a href="#" className="inline-block text-[#1b7ba0] font-bold mb-4 hover:underline">
          {warrantySection.cta}
        </a>
        <p className="text-[#1b7ba0] italic text-lg max-w-md mx-auto lg:mx-0">{warrantySection.tagline}</p>
      </div>
    </div>
  </section>
);
