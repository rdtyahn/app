import React from "react";
import { Facebook, Instagram, Linkedin, Youtube, Twitter } from "lucide-react";
import { footerColumns } from "../mock";

const Footer = () => (
  <footer className="bg-[#2b3641] text-white">
    <div className="max-w-[1500px] mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <span
            style={{ fontFamily: "'Pacifico', cursive" }}
            className="text-4xl text-white"
          >
            true
          </span>
          <span className="align-super text-xs">{"\u00ae"}</span>
          <p className="text-white/60 text-sm mt-4 leading-relaxed">
            The most trusted name in commercial refrigeration. Best-in-class refrigerators and
            freezers, made in the USA and distributed worldwide.
          </p>
          <div className="flex gap-3 mt-6">
            {[Facebook, Instagram, Linkedin, Youtube, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center hover:bg-[#1b7ba0] hover:border-[#1b7ba0] transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {footerColumns.map((col) => (
          <div key={col.title}>
            <h4 className="font-bold text-[15px] mb-4 text-white">{col.title}</h4>
            <ul className="space-y-2.5">
              {col.links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-white/60 text-sm hover:text-[#9fd4e8] transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>

    <div className="border-t border-white/10">
      <div className="max-w-[1500px] mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-white/50 text-sm">
        <p>{"\u00A9"} 2026 True Manufacturing Co., Inc. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
          <a href="#" className="hover:text-white transition-colors">Do Not Sell My Info</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
