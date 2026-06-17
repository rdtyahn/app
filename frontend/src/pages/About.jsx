import React from "react";
import { Target, Eye, Award, Factory, Leaf, Users } from "lucide-react";
import { PageHero, SectionHeading, CTASection } from "../components/true/PageBits";

const values = [
  { icon: Award, title: "Uncompromising Quality", text: "Every unit is engineered, built and tested to perform for years in the most demanding kitchens." },
  { icon: Factory, title: "American Manufacturing", text: "Proudly built in the U.S.A. with vertically integrated production and rigorous quality control." },
  { icon: Leaf, title: "Sustainable by Design", text: "Natural hydrocarbon refrigerants and high-efficiency systems lower energy use and impact." },
  { icon: Users, title: "Customer Partnership", text: "A nationwide support network dedicated to keeping your kitchen running smoothly." },
];

const milestones = [
  { year: "1945", text: "Founded on a commitment to build the most reliable commercial refrigeration." },
  { year: "1980s", text: "Expanded into glass door merchandisers, redefining cold retail display." },
  { year: "2010s", text: "Pioneered hydrocarbon refrigeration for greater efficiency and lower emissions." },
  { year: "Today", text: "Trusted in over 100 countries with the industry's strongest 7/7/7 warranty." },
];

const About = () => (
  <div>
    <PageHero
      eyebrow="About True Manufacturing"
      title="The Most Trusted Name in Commercial Refrigeration"
      subtitle="For generations, chefs and operators have relied on True for best-in-class refrigerators and freezers &mdash; made in the U.S.A. and distributed worldwide."
      image="https://images.unsplash.com/photo-1601599967100-f16100982063?w=1400&q=80"
    />

    {/* Story */}
    <section className="py-20">
      <div className="max-w-[1280px] mx-auto px-5 grid lg:grid-cols-2 gap-12 items-center">
        <div className="rounded-xl overflow-hidden shadow-lg">
          <img src="https://images.pexels.com/photos/4253296/pexels-photo-4253296.jpeg?auto=compress&cs=tinysrgb&w=1000" alt="Kitchen" className="w-full h-[420px] object-cover" />
        </div>
        <div>
          <SectionHeading eyebrow="Our Story" title="Built on Reliability, Driven by Precision" />
          <p className="text-slate-600 leading-relaxed mb-4">
            True Manufacturing was founded on a simple promise: to build commercial refrigeration that
            operators can depend on, day in and day out. That promise has guided every unit we make.
          </p>
          <p className="text-slate-600 leading-relaxed">
            From a single product line to a global catalog spanning reach-ins, merchandisers, prep
            tables, bar equipment and culinary tools, our focus has never changed &mdash; precision at every
            degree, and the coldest, most consistent holding temperatures in the industry.
          </p>
        </div>
      </div>
    </section>

    {/* Mission / Vision */}
    <section className="py-16 bg-slate-50">
      <div className="max-w-[1280px] mx-auto px-5 grid md:grid-cols-2 gap-6">
        {[
          { icon: Target, title: "Our Mission", text: "To deliver world-class commercial refrigeration and equipment that keeps our customers' kitchens running profitably and reliably." },
          { icon: Eye, title: "Our Vision", text: "To set the global standard for refrigeration through innovation, quality, and an unwavering commitment to service." },
        ].map((c) => (
          <div key={c.title} className="bg-white rounded-xl border border-slate-200 p-8">
            <div className="w-14 h-14 rounded-xl bg-[#1b7ba0]/10 flex items-center justify-center mb-5">
              <c.icon size={26} className="text-[#1b7ba0]" />
            </div>
            <h3 className="text-xl font-bold text-[#0d2b3e] mb-3">{c.title}</h3>
            <p className="text-slate-600 leading-relaxed">{c.text}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Values */}
    <section className="py-20">
      <div className="max-w-[1280px] mx-auto px-5">
        <SectionHeading eyebrow="What Drives Us" title="Our Values" center />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v) => (
            <div key={v.title} className="bg-white rounded-xl border border-slate-200 p-6 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-[#0d2b3e] flex items-center justify-center mx-auto mb-4">
                <v.icon size={24} className="text-white" />
              </div>
              <h3 className="font-bold text-[#0d2b3e] mb-2">{v.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="py-16 bg-slate-50">
      <div className="max-w-[1000px] mx-auto px-5">
        <SectionHeading eyebrow="Our Journey" title="Decades of Innovation" center />
        <div className="space-y-6">
          {milestones.map((m) => (
            <div key={m.year} className="flex gap-6 items-start bg-white rounded-xl border border-slate-200 p-6">
              <div className="text-[#1b7ba0] font-extrabold text-2xl w-24 shrink-0">{m.year}</div>
              <p className="text-slate-600 leading-relaxed pt-1">{m.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Stats */}
    <section className="py-16 bg-[#0d2b3e]">
      <div className="max-w-[1280px] mx-auto px-5 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {[["75+", "Years of Innovation"], ["100+", "Countries Served"], ["7/7/7", "Year Warranty"], ["USA", "Proudly Made"]].map(([n, l]) => (
          <div key={l}>
            <div className="text-[#7fc4dd] font-extrabold text-4xl mb-1">{n}</div>
            <div className="text-white/60 text-sm">{l}</div>
          </div>
        ))}
      </div>
    </section>

    <CTASection title="Partner with the true choice." />
  </div>
);

export default About;
