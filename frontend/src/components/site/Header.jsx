import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown, Search, Phone } from "lucide-react";
import { CATEGORY_META, CATEGORY_ORDER } from "../../data/categories";

const Logo = () => (
  <Link to="/" className="flex items-center gap-2.5 group">
    <div className="w-9 h-9 bg-[#0d2440] rounded-md flex items-center justify-center">
      <span className="text-white font-extrabold text-lg leading-none">A</span>
    </div>
    <div className="leading-none">
      <span className="block font-extrabold text-[#0d2440] text-lg tracking-tight">APEX</span>
      <span className="block text-[10px] tracking-[0.25em] text-[#64748b] font-medium">
        TRADING &amp; SUPPLY
      </span>
    </div>
  </Link>
);

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prodOpen, setProdOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const submitSearch = (e) => {
    e.preventDefault();
    navigate(`/products?search=${encodeURIComponent(q)}`);
    setMobileOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `text-[15px] font-semibold transition-colors ${
      isActive ? "text-[#1e5fa8]" : "text-[#0d2440] hover:text-[#1e5fa8]"
    }`;

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-[#0d2440] text-white text-[12.5px]">
        <div className="max-w-[1280px] mx-auto px-5 h-9 flex items-center justify-between">
          <span className="hidden sm:block text-white/70">
            Global B2B Sourcing &amp; Wholesale Distribution
          </span>
          <div className="flex items-center gap-5">
            <a href="tel:+18005550100" className="flex items-center gap-1.5 hover:text-[#7fb2e8] transition-colors">
              <Phone size={13} /> +1 (800) 555-0100
            </a>
            <Link to="/admin" className="text-white/60 hover:text-white transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className={`bg-white transition-shadow ${scrolled ? "shadow-md" : "shadow-sm"}`}>
        <div className="max-w-[1280px] mx-auto px-5 h-[68px] flex items-center justify-between gap-6">
          <Logo />

          <nav className="hidden lg:flex items-center gap-8">
            <NavLink to="/" className={navLinkClass} end>Home</NavLink>
            <NavLink to="/about" className={navLinkClass}>About Us</NavLink>
            <div
              className="relative"
              onMouseEnter={() => setProdOpen(true)}
              onMouseLeave={() => setProdOpen(false)}
            >
              <button className="flex items-center gap-1 text-[15px] font-semibold text-[#0d2440] hover:text-[#1e5fa8] transition-colors">
                Products <ChevronDown size={15} className={`transition-transform ${prodOpen ? "rotate-180" : ""}`} />
              </button>
              {prodOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[300px]">
                  <div className="bg-white rounded-lg shadow-xl border border-slate-100 p-2">
                    <Link to="/products" className="block px-4 py-2.5 rounded-md text-sm font-semibold text-[#0d2440] hover:bg-slate-50">
                      All Products
                    </Link>
                    <div className="h-px bg-slate-100 my-1" />
                    {CATEGORY_ORDER.map((slug) => {
                      const c = CATEGORY_META[slug];
                      const Icon = c.icon;
                      return (
                        <Link
                          key={slug}
                          to={`/products?category=${slug}`}
                          className="flex items-center gap-3 px-4 py-2.5 rounded-md hover:bg-slate-50 group"
                        >
                          <Icon size={18} className="text-[#1e5fa8]" />
                          <span className="text-sm font-medium text-slate-700 group-hover:text-[#0d2440]">{c.name}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
            <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <form onSubmit={submitSearch} className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search products"
                className="w-44 pl-9 pr-3 py-2 text-sm bg-slate-100 rounded-md border border-transparent focus:border-[#1e5fa8] focus:bg-white outline-none transition-colors"
              />
            </form>
            <Link
              to="/contact"
              className="bg-[#1e5fa8] hover:bg-[#16487f] text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-colors"
            >
              Request a Quote
            </Link>
          </div>

          <button className="lg:hidden text-[#0d2440]" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-lg">
          <div className="px-5 py-4 space-y-1">
            <form onSubmit={submitSearch} className="relative mb-3">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search products"
                className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-100 rounded-md outline-none"
              />
            </form>
            {[["Home", "/"], ["About Us", "/about"], ["All Products", "/products"], ["Contact", "/contact"]].map(
              ([label, to]) => (
                <Link key={to} to={to} onClick={() => setMobileOpen(false)} className="block py-2.5 font-semibold text-[#0d2440]">
                  {label}
                </Link>
              )
            )}
            <div className="pt-2 border-t border-slate-100">
              {CATEGORY_ORDER.map((slug) => (
                <Link
                  key={slug}
                  to={`/products?category=${slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-sm text-slate-600"
                >
                  {CATEGORY_META[slug].name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
