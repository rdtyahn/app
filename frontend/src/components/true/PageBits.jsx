import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export const PageHero = ({ eyebrow, title, subtitle, image, crumb }) => (
  <section className="relative bg-[#0d2b3e] overflow-hidden">
    {image && (
      <div className="absolute inset-0">
        <img src={image} alt="" className="w-full h-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d2b3e] via-[#0d2b3e]/90 to-[#0d2b3e]/60" />
      </div>
    )}
    <div className="relative max-w-[1280px] mx-auto px-5 py-16 md:py-20">
      <nav className="text-white/50 text-sm mb-3 flex items-center gap-2">
        <Link to="/" className="hover:text-white">Home</Link>
        <span>/</span>
        <span className="text-white/80">{crumb || title}</span>
      </nav>
      {eyebrow && (
        <p className="text-[#7fc4dd] font-semibold tracking-[0.18em] text-sm mb-3 uppercase">{eyebrow}</p>
      )}
      <h1 className="text-white font-extrabold text-4xl md:text-5xl leading-tight max-w-3xl">{title}</h1>
      {subtitle && <p className="text-white/65 text-lg mt-4 max-w-2xl leading-relaxed">{subtitle}</p>}
    </div>
  </section>
);

export const SectionHeading = ({ eyebrow, title, subtitle, center }) => (
  <div className={`max-w-2xl mb-12 ${center ? "mx-auto text-center" : ""}`}>
    {eyebrow && <span className="text-[#1b7ba0] font-semibold tracking-wide uppercase text-sm">{eyebrow}</span>}
    <h2 className="text-[#0d2b3e] font-extrabold text-3xl md:text-4xl mt-2">{title}</h2>
    {subtitle && <p className="text-slate-500 mt-3 leading-relaxed">{subtitle}</p>}
  </div>
);

export const CTASection = ({
  title = "Ready to build a colder, smarter kitchen?",
  subtitle = "Explore the professional collection or talk to a True specialist for a tailored recommendation.",
  primary = { label: "Shop the Collection", to: "/shop" },
  secondary = { label: "Contact Us", to: "/contact" },
}) => (
  <section className="py-16 bg-[#0d2b3e]">
    <div className="max-w-[1280px] mx-auto px-5 text-center">
      <h2 className="text-white font-extrabold text-3xl mb-4">{title}</h2>
      <p className="text-white/60 mb-8 max-w-xl mx-auto">{subtitle}</p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link to={primary.to} className="bg-[#1b7ba0] hover:bg-[#2a8fb8] text-white font-semibold px-7 py-3.5 rounded-lg transition-colors">
          {primary.label}
        </Link>
        <Link to={secondary.to} className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-7 py-3.5 rounded-lg transition-colors">
          {secondary.label} <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  </section>
);
