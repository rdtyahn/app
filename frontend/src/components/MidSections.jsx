import React from "react";
import { ArrowRight } from "lucide-react";
import { customizeSection, warrantySection } from "../mock";

export const CustomizeSpace = () => (
  <section className="py-16 bg-white">
    <div className="max-w-[1500px] mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
      <div className="overflow-hidden rounded-md shadow-lg group">
        <img
          src={customizeSection.image}
          alt="Custom finishes"
          className="w-full h-[460px] object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>
      <div className="lg:pl-8">
        <h2 className="text-[#2b3641] font-extrabold text-4xl mb-6">{customizeSection.title}</h2>
        <p className="text-[#5a6670] leading-relaxed text-lg mb-8 max-w-lg">
          {customizeSection.text}
        </p>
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

export const Warranty = () => (
  <section className="py-16 bg-[#f4f6f7]">
    <div className="max-w-[1300px] mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
      <div className="relative flex justify-center">
        <img
          src={warrantySection.image}
          alt="7-7-7 Warranty"
          className="w-full max-w-[520px] object-contain"
        />
      </div>
      <div className="text-center lg:text-left">
        <p className="text-[#5a6670] uppercase tracking-wider text-sm font-semibold mb-3">
          {warrantySection.eyebrow}
        </p>
        <h2 className="text-[#2b3641] font-extrabold text-4xl mb-5">{warrantySection.title}</h2>
        <div className="w-24 h-[2px] bg-[#1b7ba0] mb-6 mx-auto lg:mx-0" />
        <p className="text-[#5a6670] leading-relaxed text-lg mb-6 max-w-lg mx-auto lg:mx-0">
          {warrantySection.text}
        </p>
        <a
          href="#"
          className="inline-block text-[#1b7ba0] font-bold mb-4 hover:underline"
        >
          {warrantySection.cta}
        </a>
        <p className="text-[#1b7ba0] italic text-lg max-w-md mx-auto lg:mx-0">
          {warrantySection.tagline}
        </p>
      </div>
    </div>
  </section>
);
