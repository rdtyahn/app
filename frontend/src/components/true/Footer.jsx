import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Youtube, Twitter, MapPin } from "lucide-react";
import { footerColumns } from "../../data/trueData";
import TrueLogo from "./TrueLogo";

const LINK_ROUTES = {
  "About Us": "/about", "Careers": "/contact", "Newsroom": "/about", "Sustainability": "/about",
  "Contact Us": "/contact", "Warranty": "/support", "Manuals": "/resource-center",
  "Spec Sheets": "/resource-center", "Service Locator": "/support", "Parts Store": "/support",
  "Restaurants": "/concept-solutions", "Pizzeria": "/concept-solutions", "Bakery": "/concept-solutions",
  "Bar": "/concept-solutions", "Stadiums & Venues": "/concept-solutions",
  "Refrigerators": "/products", "Freezers": "/products", "Merchandisers": "/products",
  "Undercounter": "/products", "Bar Equipment": "/products",
};
const footerHref = (label) => LINK_ROUTES[label] || "/shop";

const Footer = () => (
  <footer className="bg-[#0d2b3e] text-white">
    <div className="max-w-[1480px] mx-auto px-5 py-16">
      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-1">
          <TrueLogo variant="light" />
          <p className="text-white/60 text-sm mt-5 leading-relaxed">
            The most trusted name in commercial refrigeration. Best-in-class refrigerators and
            freezers, made in the U.S.A. and distributed worldwide.
          </p>
          <div className="flex items-start gap-2 mt-4 text-white/60 text-sm">
            <MapPin size={16} className="text-[#7fc4dd] mt-0.5 shrink-0" />
            <span>2001 East Terra Lane, O'Fallon, MO 63366, USA</span>
          </div>
          <div className="flex gap-3 mt-6">
            {[Facebook, Instagram, Linkedin, Youtube, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center hover:bg-[#1b7ba0] hover:border-[#1b7ba0] transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {footerColumns.map((col) => (
          <div key={col.title}>
            <h4 className="font-bold text-[15px] mb-4">{col.title}</h4>
            <ul className="space-y-2.5">
              {col.links.map((link) => (
                <li key={link}>
                  <Link to={footerHref(link)} className="text-white/60 text-sm hover:text-[#7fc4dd] transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>

    <div className="border-t border-white/10">
      <div className="max-w-[1480px] mx-auto px-5 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-white/50 text-sm">
        <p>{"\u00A9"} 2025 True Manufacturing Co. All rights reserved.</p>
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
