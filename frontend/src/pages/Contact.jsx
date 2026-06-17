import React, { useState } from "react";
import { MapPin, Mail, Phone, Clock, Send, Loader2, CheckCircle2 } from "lucide-react";
import { PageHero } from "../components/true/PageBits";

const emptyForm = { name: "", email: "", phone: "", company: "", subject: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    // Frontend-only submission (no backend endpoint wired for contact)
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setForm(emptyForm);
    }, 800);
  };

  const cards = [
    { icon: MapPin, title: "Visit Us", lines: ["2001 East Terra Lane", "O'Fallon, MO 63366, USA"] },
    { icon: Mail, title: "Email Us", lines: ["sales@truemfg.com", "support@truemfg.com"] },
    { icon: Phone, title: "Call Us", lines: ["+1 (800) 325-6152", "+1 (636) 240-2400"] },
    { icon: Clock, title: "Hours", lines: ["Mon - Fri: 7:00 - 18:00", "Sat: 8:00 - 13:00"] },
  ];

  const inputCls = "w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-[#1b7ba0] text-sm";
  const labelCls = "block text-sm font-semibold text-[#0d2b3e] mb-1.5";

  return (
    <div>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Talk Refrigeration"
        subtitle="Have a question, need a quote, or want a tailored recommendation? Our team is ready to help."
        image="https://images.unsplash.com/photo-1630459065645-549fe5a56db4?w=1400&q=80"
      />

      <section className="py-14 bg-slate-50">
        <div className="max-w-[1280px] mx-auto px-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((c) => (
            <div key={c.title} className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="w-12 h-12 rounded-lg bg-[#1b7ba0]/10 flex items-center justify-center mb-4">
                <c.icon size={22} className="text-[#1b7ba0]" />
              </div>
              <h3 className="font-bold text-[#0d2b3e] mb-2">{c.title}</h3>
              {c.lines.map((l) => <p key={l} className="text-sm text-slate-500 leading-relaxed">{l}</p>)}
            </div>
          ))}
        </div>
      </section>

      <section className="pb-20 bg-slate-50">
        <div className="max-w-[1280px] mx-auto px-5 grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl border border-slate-200 p-8">
            <h2 className="text-2xl font-extrabold text-[#0d2b3e] mb-1">Send Us a Message</h2>
            <p className="text-slate-500 mb-6">We typically respond within one business day.</p>
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-4">
                  <CheckCircle2 size={32} className="text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-[#0d2b3e] mb-2">Message Sent!</h3>
                <p className="text-slate-500 max-w-sm">Thank you for reaching out. Our team will get back to you shortly.</p>
                <button onClick={() => setSubmitted(false)} className="mt-6 text-[#1b7ba0] font-semibold">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><label className={labelCls}>Full Name *</label><input required value={form.name} onChange={(e) => set("name", e.target.value)} className={inputCls} /></div>
                  <div><label className={labelCls}>Company</label><input value={form.company} onChange={(e) => set("company", e.target.value)} className={inputCls} /></div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><label className={labelCls}>Email *</label><input required type="email" value={form.email} onChange={(e) => set("email", e.target.value)} className={inputCls} /></div>
                  <div><label className={labelCls}>Phone</label><input value={form.phone} onChange={(e) => set("phone", e.target.value)} className={inputCls} /></div>
                </div>
                <div><label className={labelCls}>Subject</label><input value={form.subject} onChange={(e) => set("subject", e.target.value)} className={inputCls} /></div>
                <div><label className={labelCls}>Message *</label><textarea required rows={5} value={form.message} onChange={(e) => set("message", e.target.value)} className={`${inputCls} resize-none`} placeholder="How can we help you?" /></div>
                <button type="submit" disabled={submitting} className="w-full flex items-center justify-center gap-2 bg-[#1b7ba0] hover:bg-[#146283] text-white font-semibold py-3.5 rounded-lg transition-colors disabled:opacity-60">
                  {submitting ? <Loader2 size={18} className="animate-spin" /> : <Send size={17} />}
                  {submitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>

          <div className="rounded-xl overflow-hidden border border-slate-200 min-h-[480px]">
            <iframe
              title="True Manufacturing location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-90.78%2C38.78%2C-90.66%2C38.83&layer=mapnik&marker=38.81%2C-90.72"
              className="w-full h-full min-h-[480px] border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
