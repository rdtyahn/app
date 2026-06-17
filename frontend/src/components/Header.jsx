import React, { useState, useEffect } from "react";
import { Search, ChevronDown, Menu, X } from "lucide-react";
import { topNavLinks, mainNav } from "../mock";

const TrueLogo = ({ className }) => (
  <div className={className}>
    <span
      style={{
        fontFamily: "'Pacifico', cursive",
        fontStyle: "italic",
      }}
      className="text-4xl text-[#2b3641] tracking-tight select-none"
    >
      true
    </span>
    <span className="align-super text-[#2b3641] text-xs">{"\u00ae"}</span>
  </div>
);

const Header = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top utility bar */}
      <div className="bg-[#155a78] text-white text-[12px]">
        <div className="max-w-[1500px] mx-auto px-4 h-9 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1 hover:opacity-80 transition-opacity">
              <span className="inline-block w-5 h-3 bg-[url('https://flagcdn.com/w20/us.png')] bg-cover rounded-sm" />
              <span className="tracking-wider">EN</span>
            </button>
            <span className="opacity-50">|</span>
            <button className="flex items-center gap-1 opacity-70 hover:opacity-100 transition-opacity">
              <span className="inline-block w-5 h-3 bg-[url('https://flagcdn.com/w20/mx.png')] bg-cover rounded-sm" />
              <span className="tracking-wider">ES</span>
            </button>
          </div>
          <nav className="hidden lg:flex items-center gap-6 tracking-wider">
            {topNavLinks.map((l) => (
              <a key={l.label} href={l.href} className="hover:text-[#9fd4e8] transition-colors">
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="border border-white/60 px-3 py-1 rounded-sm hover:bg-white hover:text-[#155a78] transition-colors"
            >
              CONTACT US
            </a>
            <button className="flex items-center gap-1 hover:text-[#9fd4e8] transition-colors">
              <Search size={14} /> <span className="tracking-wider">SITE SEARCH</span>
            </button>
          </nav>
        </div>
      </div>

      {/* Main nav */}
      <div className={`bg-white transition-shadow ${scrolled ? "shadow-md" : "shadow-sm"}`}>
        <div className="max-w-[1500px] mx-auto px-4 h-[68px] flex items-center justify-between">
          <a href="#home" className="flex items-center">
           		<img src="https://www.truemfg.com/wp-content/themes/truemfg/assets/images/logo-true-mfg.png" class="logo" alt="True Manufacturing"  />
          </a>

          <nav className="hidden lg:flex items-center gap-7" onMouseLeave={() => setOpenMenu(null)}>
            {mainNav.map((item) => (
              <div key={item.label} className="" onMouseEnter={() => setOpenMenu(item.label)}>
                <button className="flex items-center gap-1 text-[#2b3641] font-semibold text-[14px] tracking-wide py-6 hover:text-[#1b7ba0] transition-colors">
                  {item.label}
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${openMenu === item.label ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
            ))}
          </nav>

          <button className="lg:hidden text-[#2b3641]" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mega menu dropdown */}
        {openMenu && (
          <div
            className="hidden lg:block absolute left-0 right-0 bg-white border-t border-gray-100 shadow-xl"
            onMouseEnter={() => setOpenMenu(openMenu)}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <div className="max-w-[1500px] mx-auto px-4 py-8">
              <div className="grid grid-cols-4 gap-8">
                {mainNav
                  .find((m) => m.label === openMenu)
                  ?.columns.map((col) => (
                    <div key={col.title}>
                      <h4 className="text-[#1b7ba0] font-bold text-[13px] uppercase tracking-wider mb-3">
                        {col.title}
                      </h4>
                      <ul className="space-y-2">
                        {col.items.map((it) => (
                          <li key={it}>
                            <a
                              href="#"
                              className="text-[#48535d] text-[14px] hover:text-[#1b7ba0] hover:translate-x-1 inline-block transition-all"
                            >
                              {it}
                            </a>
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
        <div className="lg:hidden bg-white border-t border-gray-100 max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            {mainNav.map((item) => (
              <details key={item.label} className="border-b border-gray-100 py-2">
                <summary className="font-semibold text-[#2b3641] cursor-pointer list-none flex justify-between items-center">
                  {item.label} <ChevronDown size={16} />
                </summary>
                <div className="pl-3 py-2 space-y-2">
                  {item.columns.flatMap((c) => c.items).map((it) => (
                    <a key={it} href="#" className="block text-[#48535d] text-sm py-1">
                      {it}
                    </a>
                  ))}
                </div>
              </details>
            ))}
            <div className="pt-3 grid grid-cols-2 gap-2">
              {topNavLinks.map((l) => (
                <a key={l.label} href={l.href} className="text-[13px] text-[#155a78] font-medium py-1">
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
