import React from "react";
import { ShoppingBag, Headphones } from "lucide-react";
import { partsSection, supportSection } from "../mock";

export const PartsStore = () => (
  <section className="py-20 bg-[#eef1f2]">
    <div className="max-w-[1300px] mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
      <div className="text-center">
        <ShoppingBag size={48} className="text-[#1b7ba0] mx-auto mb-5" strokeWidth={1.5} />
        <p className="text-[#5a6670] uppercase tracking-[0.2em] text-sm font-semibold mb-3">
          {partsSection.eyebrow}
        </p>
        <h2 className="text-[#2b3641] font-extrabold text-4xl mb-5">{partsSection.title}</h2>
        <div className="w-28 h-[2px] bg-[#1b7ba0] mb-6 mx-auto" />
        <p className="text-[#5a6670] leading-relaxed text-lg mb-8 max-w-md mx-auto">
          {partsSection.text}
        </p>
        <div className="flex gap-4 justify-center">
          {partsSection.buttons.map((b) => (
            <a
              key={b}
              href="#"
              className="bg-[#1b7ba0] hover:bg-[#146283] text-white font-semibold px-8 py-3 rounded-sm transition-colors"
            >
              {b}
            </a>
          ))}
        </div>
      </div>
      <div className="overflow-hidden rounded-md shadow-lg">
        <img
          src={partsSection.image}
          alt="True parts store"
          className="w-full h-[440px] object-cover"
        />
      </div>
    </div>
  </section>
);

export const CustomerSupport = () => (
  <section className="py-20 bg-[#1b7ba0]">
    <div className="max-w-[900px] mx-auto px-6 text-center">
      <Headphones size={48} className="text-white mx-auto mb-5" strokeWidth={1.5} />
      <h2 className="text-white font-bold text-2xl tracking-[0.15em] mb-5">
        {supportSection.eyebrow}
      </h2>
      <p className="text-white/90 leading-relaxed text-lg mb-8 max-w-2xl mx-auto">
        {supportSection.text}
      </p>
      <a
        href="#"
        className="inline-block bg-white text-[#1b7ba0] font-bold px-9 py-3 rounded-sm hover:bg-[#eaf4f8] transition-colors"
      >
        {supportSection.cta}
      </a>
    </div>
  </section>
);
