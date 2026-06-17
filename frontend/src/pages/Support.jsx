import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck, FileText, MapPin, ClipboardCheck, ShoppingBag, HelpCircle,
  Plus, Minus, ArrowRight,
} from "lucide-react";
import { PageHero, SectionHeading } from "../components/true/PageBits";

const supportCards = [
  { icon: ShieldCheck, title: "Warranty", text: "Register your unit and review the industry-leading 7/7/7 warranty coverage." },
  { icon: FileText, title: "Manuals & Spec Sheets", text: "Download installation manuals, spec sheets and parts diagrams for any model." },
  { icon: MapPin, title: "Find a Servicer", text: "Locate a factory-authorized service technician anywhere in your region." },
  { icon: ClipboardCheck, title: "Register a Product", text: "Activate your warranty in minutes by registering your new True product." },
  { icon: ShoppingBag, title: "Parts Store", text: "Shop genuine True parts direct for the fastest possible service turnaround." },
  { icon: HelpCircle, title: "FAQs", text: "Find quick answers to the most common questions about our equipment." },
];

const faqs = [
  { q: "What does the 7/7/7 warranty cover?", a: "On qualifying hydrocarbon units, True provides 7 years of parts, 7 years of labor and 7 years of compressor coverage \u2014 the strongest, most reliable warranty in the industry." },
  { q: "How do I register my product?", a: "Use the 'Register a Product' option above, enter your model and serial number along with the purchase date, and your warranty will be activated automatically." },
  { q: "Where can I find a spec sheet or manual?", a: "Every model has a downloadable spec sheet and installation manual in our Resource Center. Search by model number to find the exact documents you need." },
  { q: "How do I find a service technician?", a: "Our Service Locator connects you with factory-authorized servicers in your area to ensure repairs are handled with genuine parts and trained expertise." },
  { q: "Are genuine replacement parts available?", a: "Yes. The True Parts Store stocks an expansive domestic inventory so you can order genuine parts directly for the quickest turnaround." },
];

const FaqItem = ({ item, open, onToggle }) => (
  <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
    <button onClick={onToggle} className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left">
      <span className="font-semibold text-[#0d2b3e]">{item.q}</span>
      {open ? <Minus size={18} className="text-[#1b7ba0] shrink-0" /> : <Plus size={18} className="text-[#1b7ba0] shrink-0" />}
    </button>
    {open && <div className="px-5 pb-5 text-slate-600 leading-relaxed">{item.a}</div>}
  </div>
);

const Support = () => {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div>
      <PageHero
        eyebrow="Support"
        title="Help When You Need It Most"
        subtitle="Our extensive support network of True professionals is dedicated to keeping your kitchen running smoothly."
        image="https://images.unsplash.com/photo-1630459065645-549fe5a56db4?w=1400&q=80"
      />

      {/* Warranty highlight */}
      <section className="py-14 bg-[#1b7ba0]">
        <div className="max-w-[1280px] mx-auto px-5 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-5">
            <ShieldCheck size={48} className="text-white shrink-0" />
            <div>
              <h2 className="text-white font-extrabold text-2xl">Service Bill Free for 7 Years</h2>
              <p className="text-white/80">7-Year Parts &middot; 7-Year Labor &middot; 7-Year Compressor on all hydrocarbon units.</p>
            </div>
          </div>
          <Link to="/contact" className="bg-white text-[#1b7ba0] font-bold px-7 py-3 rounded-lg hover:bg-[#eaf4f8] transition-colors whitespace-nowrap">
            View Warranty Details
          </Link>
        </div>
      </section>

      {/* Support options */}
      <section className="py-20">
        <div className="max-w-[1280px] mx-auto px-5">
          <SectionHeading eyebrow="How Can We Help?" title="Support Resources" center />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {supportCards.map((c) => (
              <div key={c.title} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md hover:border-[#1b7ba0]/30 transition-all">
                <div className="w-12 h-12 rounded-lg bg-[#1b7ba0]/10 flex items-center justify-center mb-4">
                  <c.icon size={22} className="text-[#1b7ba0]" />
                </div>
                <h3 className="font-bold text-[#0d2b3e] mb-2">{c.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-4">{c.text}</p>
                <Link to="/contact" className="inline-flex items-center gap-1.5 text-[#1b7ba0] font-semibold text-sm">
                  Learn more <ArrowRight size={15} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-[860px] mx-auto px-5">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" center />
          <div className="space-y-3">
            {faqs.map((item, i) => (
              <FaqItem key={i} item={item} open={openIdx === i} onToggle={() => setOpenIdx(openIdx === i ? -1 : i)} />
            ))}
          </div>
          <div className="text-center mt-10">
            <p className="text-slate-500 mb-4">Still have questions? Our team is here to help.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-[#1b7ba0] hover:bg-[#146283] text-white font-semibold px-7 py-3 rounded-lg transition-colors">
              Contact Support <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Support;
