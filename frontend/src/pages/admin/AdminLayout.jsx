import React from "react";
import { NavLink, Outlet, Navigate, Link, useNavigate } from "react-router-dom";
import { LayoutDashboard, Package, FileText, Mail, LogOut, ExternalLink, Loader2 } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const navItems = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/quotes", label: "Quote Requests", icon: FileText },
  { to: "/admin/contacts", label: "Inquiries", icon: Mail },
];

const AdminLayout = () => {
  const { isAuthed, loading, logout, admin } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 size={32} className="animate-spin text-[#1e5fa8]" />
      </div>
    );
  }
  if (!isAuthed) return <Navigate to="/admin" replace />;

  const handleLogout = () => {
    logout();
    navigate("/admin");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0d2440] text-white flex flex-col fixed h-screen">
        <div className="p-6 border-b border-white/10">
          <Link to="/admin/dashboard" className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-white rounded-md flex items-center justify-center">
              <span className="text-[#0d2440] font-extrabold text-lg">A</span>
            </div>
            <div className="leading-none">
              <span className="block font-extrabold">APEX</span>
              <span className="block text-[10px] tracking-[0.2em] text-white/50">ADMIN PANEL</span>
            </div>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? "bg-[#1e5fa8] text-white" : "text-white/60 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <item.icon size={18} /> {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10 space-y-1">
          <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-white/60 hover:bg-white/5 hover:text-white transition-colors">
            <ExternalLink size={18} /> View Website
          </a>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-white/60 hover:bg-rose-500/20 hover:text-rose-300 transition-colors">
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 ml-64">
        <header className="bg-white border-b border-slate-200 px-8 h-16 flex items-center justify-end sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="text-right leading-tight">
              <p className="text-sm font-semibold text-[#0d2440]">{admin?.username || "Admin"}</p>
              <p className="text-xs text-slate-400">Administrator</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#1e5fa8] text-white flex items-center justify-center font-bold uppercase">
              {(admin?.username || "A")[0]}
            </div>
          </div>
        </header>
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
