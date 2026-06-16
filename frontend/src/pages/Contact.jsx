import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Mail, Phone, Clock, Send, Loader2, CheckCircle2 } from "lucide-react";
import api from "../lib/api";

const emptyForm = { name: "", email: "", phone: "", company: "", subject: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await api.post("/contact", form);
      setSubmitted(true);
      setForm(emptyForm);
    } catch (e) {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const contactCards = [
    { icon: MapPin, title: "Visit Us", lines: ["1200 Commerce Park Drive", "Houston, TX 77032, USA"] },
    { icon: Mail, title: "Email Us", lines: ["sales@apextrading.com", "support@apextrading.com"] },
    { icon: Phone, title: "Call Us", lines: ["+1 (800) 555-0100", "+1 (713) 555-0188"] },
    { icon: Clock, title: "Business Hours", lines: ["Mon - Fri: 8:00 - 18:00", "Sat: 9:00 - 13:00"] },
  ];

  return (
    <div>
      <section className="bg-[#0d2440] py-16">
        <div className="max-w-[1280px] mx-auto px-5">
          <nav className="text-white/50 text-sm mb-3 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link><span>/</span><span className="text-white/80">Contact</span>
          </nav>
          <h1 className="text-white font-extrabold text-4xl md:text-5xl mb-4">Get in Touch</h1>
          <p className="text-white/60 text-lg max-w-2xl">
            Have a question or need a quote? Our B2B team is ready to help you source the right products for your business.
          </p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="py-14 bg-slate-50">
        <div className="max-w-[1280px] mx-auto px-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactCards.map((c) => (
            <div key={c.title} className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="w-12 h-12 rounded-lg bg-[#1e5fa8]/10 flex items-center justify-center mb-4">
                <c.icon size={22} className="text-[#1e5fa8]" />
              </div>
              <h3 className="font-bold text-[#0d2440] mb-2">{c.title}</h3>
              {c.lines.map((l) => <p key={l} className="text-sm text-slate-500 leading-relaxed">{l}</p>)}
            </div>
          ))}
        </div>
      </section>

      {/* Form + Map */}
      <section className="pb-20 bg-slate-50">
        <div className="max-w-[1280px] mx-auto px-5 grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white rounded-xl border border-slate-200 p-8">
            <h2 className="text-2xl font-extrabold text-[#0d2440] mb-1">Send Us a Message</h2>
            <p className="text-slate-500 mb-6">We typically respond within one business day.</p>
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-4">
                  <CheckCircle2 size={32} className="text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-[#0d2440] mb-2">Message Sent!</h3>
                <p className="text-slate-500 max-w-sm">Thank you for reaching out. Our team will get back to you shortly.</p>
                <button onClick={() => setSubmitted(false)} className="mt-6 text-[#1e5fa8] font-semibold">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Full Name *" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
                  <Field label="Company" value={form.company} onChange={(v) => setForm({ ...form, company: v })} />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Email *" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
                  <Field label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
                </div>
                <Field label="Subject" value={form.subject} onChange={(v) => setForm({ ...form, subject: v })} />
                <div>
                  <label className="block text-sm font-semibold text-[#0d2440] mb-1.5">Message *</label>
                  <textarea
                    value={form.message}
                    required
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    placeholder="How can we help you?"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-[#1e5fa8] text-sm resize-none"
                  />
                </div>
                {error && <p className="text-sm text-rose-600">{error}</p>}
                <button type="submit" disabled={submitting} className="w-full flex items-center justify-center gap-2 bg-[#1e5fa8] hover:bg-[#16487f] text-white font-semibold py-3.5 rounded-lg transition-colors disabled:opacity-60">
                  {submitting ? <Loader2 size={18} className="animate-spin" /> : <Send size={17} />}
                  {submitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>

          {/* Map */}
          <div className="rounded-xl overflow-hidden border border-slate-200 min-h-[480px]">
            <iframe
              title="Apex Trading location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-95.45%2C29.93%2C-95.25%2C30.05&layer=mapnik&marker=29.99%2C-95.35"
              className="w-full h-full min-h-[480px] border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const Field = ({ label, value, onChange, type = "text", required }) => (
  <div>
    <label className="block text-sm font-semibold text-[#0d2440] mb-1.5">{label}</label>
    <input
      type={type}
      value={value}
      required={required}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-[#1e5fa8] text-sm"
    />
  </div>
);

export default Contact;
