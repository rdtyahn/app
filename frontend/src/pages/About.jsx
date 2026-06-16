import React from "react";
import { Link } from "react-router-dom";
import { Target, Eye, Award, Users, ArrowRight, CheckCircle2 } from "lucide-react";

const ABOUT_IMG = "https://images.pexels.com/photos/4487383/pexels-photo-4487383.jpeg?w=1000";
const FACILITY_IMG = "https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?w=1000&q=80";

const About = () => (
  <div>
    {/* Hero */}
    <section className="bg-[#0d2440] py-16">
      <div className="max-w-[1280px] mx-auto px-5">
        <nav className="text-white/50 text-sm mb-3 flex items-center gap-2">
          <Link to="/" className="hover:text-white">Home</Link><span>/</span><span className="text-white/80">About Us</span>
        </nav>
        <h1 className="text-white font-extrabold text-4xl md:text-5xl mb-4">About Apex Trading &amp; Supply</h1>
        <p className="text-white/60 text-lg max-w-2xl">
          A trusted name in B2B trading and supply, connecting businesses with quality products and
          dependable sourcing for more than two decades.
        </p>
      </div>
    </section>

    {/* Story */}
    <section className="py-20">
      <div className="max-w-[1280px] mx-auto px-5 grid lg:grid-cols-2 gap-12 items-center">
        <div className="rounded-xl overflow-hidden shadow-lg">
          <img src={ABOUT_IMG} alt="Warehouse operations" className="w-full h-[420px] object-cover" />
        </div>
        <div>
          <span className="text-[#1e5fa8] font-semibold uppercase tracking-wide text-sm">Our Story</span>
          <h2 className="text-[#0d2440] font-extrabold text-3xl md:text-4xl mt-2 mb-5">Built on Trust, Driven by Reliability</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Founded in 1998, Apex Trading &amp; Supply began as a regional distributor and has grown
            into a multi-division trading partner serving clients across more than 40 countries. Our
            success is built on a simple promise: deliver the right products, at the right price, on time.
          </p>
          <p className="text-slate-600 leading-relaxed mb-6">
            Today we supply food ingredients, commercial kitchen equipment, construction materials and
            wholesale goods to manufacturers, distributors, contractors and foodservice operators worldwide.
          </p>
          <ul className="space-y-3">
            {["Rigorous supplier vetting and quality control", "Transparent pricing and dependable lead times", "End-to-end logistics and after-sales support"].map((i) => (
              <li key={i} className="flex items-start gap-3 text-slate-700">
                <CheckCircle2 size={20} className="text-[#1e5fa8] mt-0.5 shrink-0" /> {i}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    {/* Mission / Vision */}
    <section className="py-20 bg-slate-50">
      <div className="max-w-[1280px] mx-auto px-5 grid md:grid-cols-2 gap-6">
        {[
          { icon: Target, title: "Our Mission", text: "To be the most dependable supply partner for businesses worldwide \u2014 delivering quality products and sourcing solutions that keep our clients' operations running smoothly and profitably." },
          { icon: Eye, title: "Our Vision", text: "To set the global standard for B2B trading excellence through integrity, innovation and an unwavering commitment to service \u2014 building lasting partnerships across every industry we serve." },
        ].map((c) => (
          <div key={c.title} className="bg-white rounded-xl border border-slate-200 p-8">
            <div className="w-13 h-13 w-14 h-14 rounded-xl bg-[#1e5fa8]/10 flex items-center justify-center mb-5">
              <c.icon size={26} className="text-[#1e5fa8]" />
            </div>
            <h3 className="text-xl font-bold text-[#0d2440] mb-3">{c.title}</h3>
            <p className="text-slate-600 leading-relaxed">{c.text}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Values / Stats */}
    <section className="py-20">
      <div className="max-w-[1280px] mx-auto px-5">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-[#1e5fa8] font-semibold uppercase tracking-wide text-sm">Why Choose Us</span>
            <h2 className="text-[#0d2440] font-extrabold text-3xl md:text-4xl mt-2 mb-6">Values That Drive Every Shipment</h2>
            <div className="space-y-6">
              {[
                { icon: Award, title: "Uncompromising Quality", text: "Every product is sourced from vetted suppliers and quality-checked before it reaches you." },
                { icon: Users, title: "Customer Partnership", text: "We act as an extension of your team, with dedicated managers who understand your needs." },
                { icon: Target, title: "Reliability at Scale", text: "From single pallets to full containers, we deliver consistently, on time, every time." },
              ].map((v) => (
                <div key={v.title} className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#0d2440] flex items-center justify-center shrink-0">
                    <v.icon size={22} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0d2440] mb-1">{v.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{v.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img src={FACILITY_IMG} alt="Facility" className="w-full h-[460px] object-cover" />
          </div>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-16 bg-[#0d2440]">
      <div className="max-w-[1280px] mx-auto px-5 text-center">
        <h2 className="text-white font-extrabold text-3xl mb-4">Ready to source with confidence?</h2>
        <p className="text-white/60 mb-8 max-w-xl mx-auto">Explore our catalog or get in touch with our team for a tailored quote.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/products" className="bg-[#1e5fa8] hover:bg-[#2a6fbf] text-white font-semibold px-7 py-3.5 rounded-lg transition-colors">Browse Products</Link>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-7 py-3.5 rounded-lg transition-colors">
            Contact Us <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  </div>
);

export default About;
