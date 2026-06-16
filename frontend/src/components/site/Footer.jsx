import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Mail, Phone, Linkedin, Facebook, Twitter } from "lucide-react";
import { CATEGORY_META, CATEGORY_ORDER } from "../../data/categories";

const Footer = () => (
  <footer className="bg-[#0d2440] text-white">
    <div className="max-w-[1280px] mx-auto px-5 py-16">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 bg-white rounded-md flex items-center justify-center">
              <span className="text-[#0d2440] font-extrabold text-lg">A</span>
            </div>
            <div className="leading-none">
              <span className="block font-extrabold text-lg">APEX</span>
              <span className="block text-[10px] tracking-[0.25em] text-white/60">TRADING &amp; SUPPLY</span>
            </div>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">
            A trusted B2B trading and supply partner delivering quality products and dependable
            global sourcing across food, kitchen, construction and wholesale sectors.
          </p>
          <div className="flex gap-3 mt-5">
            {[Linkedin, Facebook, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#1e5fa8] hover:border-[#1e5fa8] transition-colors">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-4">Categories</h4>
          <ul className="space-y-2.5">
            {CATEGORY_ORDER.map((slug) => (
              <li key={slug}>
                <Link to={`/products?category=${slug}`} className="text-white/60 text-sm hover:text-white transition-colors">
                  {CATEGORY_META[slug].name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4">Company</h4>
          <ul className="space-y-2.5">
            {[["Home", "/"], ["About Us", "/about"], ["All Products", "/products"], ["Contact", "/contact"], ["Admin Panel", "/admin"]].map(([l, t]) => (
              <li key={t}>
                <Link to={t} className="text-white/60 text-sm hover:text-white transition-colors">{l}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4">Get in Touch</h4>
          <ul className="space-y-3 text-sm text-white/60">
            <li className="flex items-start gap-2.5">
              <MapPin size={17} className="text-[#7fb2e8] mt-0.5 shrink-0" />
              <span>1200 Commerce Park Drive, Houston, TX 77032, USA</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={17} className="text-[#7fb2e8] shrink-0" />
              <a href="mailto:sales@apextrading.com" className="hover:text-white">sales@apextrading.com</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={17} className="text-[#7fb2e8] shrink-0" />
              <a href="tel:+18005550100" className="hover:text-white">+1 (800) 555-0100</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div className="border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-white/50 text-sm">
        <p>{"\u00A9"} 2025 Apex Trading &amp; Supply Co. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
