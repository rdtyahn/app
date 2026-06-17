import React from "react";
import { Link } from "react-router-dom";
import { FileText, FileBox, Zap, FileSpreadsheet, PlayCircle, Download, ArrowRight } from "lucide-react";
import { PageHero, SectionHeading, CTASection } from "../components/true/PageBits";

const resources = [
  { icon: FileText, title: "Product Brochures", text: "Full-line and product-family brochures to share with your team or clients.", count: "24 documents" },
  { icon: FileBox, title: "CAD Drawings", text: "Detailed CAD files and drawings for kitchen planning and design layouts.", count: "180+ files" },
  { icon: Zap, title: "Energy Guides", text: "Energy Star ratings and efficiency data to inform purchasing decisions.", count: "36 guides" },
  { icon: FileSpreadsheet, title: "Spec Sheets", text: "Technical specification sheets for every model in the catalog.", count: "300+ sheets" },
  { icon: PlayCircle, title: "Videos", text: "Product demos, installation walkthroughs and maintenance tutorials.", count: "48 videos" },
  { icon: FileText, title: "Warranty Documents", text: "Warranty terms, registration forms and coverage details in one place.", count: "12 documents" },
];

const ResourceCenter = () => (
  <div>
    <PageHero
      eyebrow="Resource Center"
      title="Everything You Need, In One Place"
      subtitle="Brochures, CAD drawings, spec sheets, energy guides and videos &mdash; the complete library to plan, specify and maintain your True equipment."
      image="https://images.unsplash.com/photo-1601599967100-f16100982063?w=1400&q=80"
    />

    <section className="py-20">
      <div className="max-w-[1280px] mx-auto px-5">
        <SectionHeading eyebrow="Library" title="Browse Resources" center />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((r) => (
            <div key={r.title} className="group bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg hover:border-[#1b7ba0]/30 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-[#0d2b3e] flex items-center justify-center">
                  <r.icon size={22} className="text-white" />
                </div>
                <span className="text-xs font-semibold text-slate-400">{r.count}</span>
              </div>
              <h3 className="font-bold text-[#0d2b3e] mb-2">{r.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">{r.text}</p>
              <button className="inline-flex items-center gap-1.5 text-[#1b7ba0] font-semibold text-sm group-hover:gap-2.5 transition-all">
                <Download size={15} /> Browse &amp; Download
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Quick links */}
    <section className="py-16 bg-slate-50">
      <div className="max-w-[1280px] mx-auto px-5 grid md:grid-cols-3 gap-6">
        {[
          { title: "Need a specific model?", text: "Search the catalog and download its complete documentation set.", to: "/shop", cta: "Browse Catalog" },
          { title: "Planning a new kitchen?", text: "Talk to a specialist about layouts, CAD files and configurations.", to: "/contact", cta: "Contact Us" },
          { title: "Looking for support?", text: "Find warranty info, manuals and a factory-authorized servicer.", to: "/support", cta: "Visit Support" },
        ].map((q) => (
          <div key={q.title} className="bg-white rounded-xl border border-slate-200 p-7">
            <h3 className="font-bold text-[#0d2b3e] text-lg mb-2">{q.title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed mb-4">{q.text}</p>
            <Link to={q.to} className="inline-flex items-center gap-1.5 text-[#1b7ba0] font-semibold text-sm">
              {q.cta} <ArrowRight size={15} />
            </Link>
          </div>
        ))}
      </div>
    </section>

    <CTASection title="Can't find what you're looking for?" subtitle="Our team can help you locate any document, drawing or guide you need." primary={{ label: "Browse Catalog", to: "/shop" }} />
  </div>
);

export default ResourceCenter;
