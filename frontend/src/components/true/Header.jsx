import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, ChevronDown, Menu, X, ShoppingCart } from "lucide-react";
import { topNavLinks, mainNav } from "../../data/trueData";
import { useCart } from "../../context/CartContext";
import TrueLogo from "./TrueLogo";

const Header = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeMenu = mainNav.find((m) => m.label === openMenu);

  const CartButton = () => (
    <Link
      to="/cart"
      className="relative flex items-center justify-center w-10 h-10 rounded-md text-[#0d2b3e] hover:bg-slate-100 transition-colors"
      aria-label="Cart"
    >
      <ShoppingCart size={21} />
      {count > 0 && (
        <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#1b7ba0] text-white text-[11px] font-bold flex items-center justify-center">
          {count}
        </span>
      )}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top utility bar */}
      <div className="bg-[#0d2b3e] text-white text-[12px]">
        <div className="max-w-[1480px] mx-auto px-5 h-9 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1 hover:opacity-80 transition-opacity">
              <span className="inline-block w-5 h-3 bg-[url('https://flagcdn.com/w20/us.png')] bg-cover rounded-sm" />
              <span className="tracking-wider">EN</span>
            </button>
            <span className="opacity-40">|</span>
            <button className="flex items-center gap-1 opacity-70 hover:opacity-100 transition-opacity">
              <span className="inline-block w-5 h-3 bg-[url('https://flagcdn.com/w20/mx.png')] bg-cover rounded-sm" />
              <span className="tracking-wider">ES</span>
            </button>
          </div>
          <nav className="hidden xl:flex items-center gap-6 tracking-wide">
            {topNavLinks.map((l) => (
              <a key={l.label} href={l.href} className="hover:text-[#7fc4dd] transition-colors">
                {l.label}
              </a>
            ))}
            <Link
              to="/contact"
              className="border border-white/50 px-3 py-1 rounded-sm hover:bg-white hover:text-[#0d2b3e] transition-colors"
            >
              CONTACT US
            </Link>
            <Link to="/shop" className="flex items-center gap-1 hover:text-[#7fc4dd] transition-colors">
              <Search size={14} /> <span className="tracking-wide">SITE SEARCH</span>
            </Link>
          </nav>
        </div>
      </div>

      {/* Main nav */}
      <div className={`bg-white transition-shadow ${scrolled ? "shadow-md" : "shadow-sm"}`}>
        <div className="max-w-[1480px] mx-auto px-5 h-[70px] flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center">
            <TrueLogo />
          </Link>

          <nav className="hidden lg:flex items-center gap-7" onMouseLeave={() => setOpenMenu(null)}>
            {mainNav.map((item) => (
              <div key={item.label} onMouseEnter={() => setOpenMenu(item.label)}>
                <Link
                  to={item.path}
                  className="flex items-center gap-1 text-[#0d2b3e] font-semibold text-[13.5px] tracking-wide py-6 hover:text-[#1b7ba0] transition-colors"
                >
                  {item.label}
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${openMenu === item.label ? "rotate-180" : ""}`}
                  />
                </Link>
              </div>
            ))}
            <Link
              to="/shop"
              className="text-[#1b7ba0] font-bold text-[13.5px] tracking-wide hover:text-[#146283] transition-colors"
              onMouseEnter={() => setOpenMenu(null)}
            >
              SHOP
            </Link>
          </nav>

          <div className="flex items-center gap-1">
            <CartButton />
            <button className="lg:hidden text-[#0d2b3e] ml-1" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mega menu */}
        {activeMenu && (
          <div
            className="hidden lg:block absolute left-0 right-0 bg-white border-t border-slate-100 shadow-xl"
            onMouseEnter={() => setOpenMenu(activeMenu.label)}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <div className="max-w-[1480px] mx-auto px-5 py-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[#0d2b3e] font-extrabold text-lg">{activeMenu.label}</h3>
                <Link to={activeMenu.path} className="text-[#1b7ba0] font-semibold text-sm hover:text-[#146283]">
                  View all &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-4 gap-8">
                {activeMenu.columns.map((col) => (
                  <div key={col.title}>
                    <h4 className="text-[#1b7ba0] font-bold text-[13px] uppercase tracking-wider mb-3">
                      {col.title}
                    </h4>
                    <ul className="space-y-2">
                      {col.items.map((it) => (
                        <li key={it}>
                          <Link
                            to={activeMenu.path}
                            className="text-[#48535d] text-[14px] hover:text-[#1b7ba0] hover:translate-x-1 inline-block transition-all"
                          >
                            {it}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 max-h-[80vh] overflow-y-auto">
          <div className="px-5 py-4 space-y-1">
            <Link to="/shop" onClick={() => setMobileOpen(false)} className="block font-bold text-[#1b7ba0] py-2.5 border-b border-slate-100">
              SHOP THE COLLECTION
            </Link>
            {mainNav.map((item) => (
              <details key={item.label} className="border-b border-slate-100 py-2">
                <summary className="font-semibold text-[#0d2b3e] cursor-pointer list-none flex justify-between items-center">
                  {item.label} <ChevronDown size={16} />
                </summary>
                <div className="pl-3 py-2 space-y-2">
                  <Link to={item.path} onClick={() => setMobileOpen(false)} className="block text-[#1b7ba0] text-sm font-semibold py-1">
                    View {item.label}
                  </Link>
                  {item.columns.flatMap((c) => c.items).map((it) => (
                    <Link key={it} to={item.path} onClick={() => setMobileOpen(false)} className="block text-[#48535d] text-sm py-1">
                      {it}
                    </Link>
                  ))}
                </div>
              </details>
            ))}
            <div className="pt-3 grid grid-cols-2 gap-2">
              <Link to="/contact" onClick={() => setMobileOpen(false)} className="text-[13px] text-[#0d2b3e] font-medium py-1">CONTACT US</Link>
              {topNavLinks.map((l) => (
                <a key={l.label} href={l.href} className="text-[13px] text-[#0d2b3e] font-medium py-1">
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
