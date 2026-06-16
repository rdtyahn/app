import React, { useState } from "react";
import { useNavigate, Navigate, Link } from "react-router-dom";
import { Lock, User, Loader2, ArrowLeft } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const AdminLogin = () => {
  const { login, isAuthed, loading } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  if (!loading && isAuthed) return <Navigate to="/admin/dashboard" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(username, password);
      navigate("/admin/dashboard");
    } catch (e) {
      setError("Invalid username or password.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d2440] flex items-center justify-center px-5">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center gap-2 text-white/60 hover:text-white text-sm mb-6 transition-colors">
          <ArrowLeft size={16} /> Back to website
        </Link>
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 bg-[#0d2440] rounded-md flex items-center justify-center">
              <span className="text-white font-extrabold text-lg">A</span>
            </div>
            <div className="leading-none">
              <span className="block font-extrabold text-[#0d2440] text-lg">APEX</span>
              <span className="block text-[10px] tracking-[0.2em] text-slate-400">ADMIN PANEL</span>
            </div>
          </div>
          <h1 className="text-2xl font-extrabold text-[#0d2440] mb-1">Welcome back</h1>
          <p className="text-slate-500 mb-6">Sign in to manage your product catalog.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#0d2440] mb-1.5">Username</label>
              <div className="relative">
                <User size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-[#1e5fa8]"
                  placeholder="admin"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0d2440] mb-1.5">Password</label>
              <div className="relative">
                <Lock size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-[#1e5fa8]"
                  placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
                />
              </div>
            </div>
            {error && <p className="text-sm text-rose-600">{error}</p>}
            <button type="submit" disabled={submitting} className="w-full flex items-center justify-center gap-2 bg-[#1e5fa8] hover:bg-[#16487f] text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-60">
              {submitting && <Loader2 size={18} className="animate-spin" />}
              {submitting ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 p-3.5 bg-slate-50 rounded-lg text-sm text-slate-500">
            <strong className="text-[#0d2440]">Demo credentials:</strong> admin / admin123
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
