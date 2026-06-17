import React, { useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { conceptSolutions, statsBar } from "../../data/trueData";

export const StatsBar = () => (
  <section className="bg-[#0d2b3e]">
    <div className="max-w-[1480px] mx-auto px-5 grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
      {statsBar.map((s) => (
        <div key={s.label} className="py-7 text-center">
          <div className="text-[#7fc4dd] font-extrabold text-3xl md:text-4xl">{s.value}</div>
          <div className="text-white/60 text-sm mt-1 font-medium">{s.label}</div>
        </div>
      ))}
    </div>
  </section>
);

const ConceptSolutions = () => {
  const scrollRef = useRef(null);
  const scroll = (dir) => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: dir * 380, behavior: "smooth" });
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1480px] mx-auto px-5">
        <div className="grid lg:grid-cols-[320px_1fr] gap-10 items-center">
          <div>
            <h2 className="text-[#0d2b3e] font-extrabold text-3xl mb-5">Concept Solutions</h2>
            <p className="text-[#5a6670] leading-relaxed mb-6">
              True provides diverse units to suit your needs. Our line of products is ready to
              support you with innovative designs and the coldest holding temperatures.
            </p>
            <a href="#" className="group inline-flex items-center gap-2 text-[#1b7ba0] font-bold tracking-wide">
              VIEW ALL
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="relative">
            <div ref={scrollRef} className="flex gap-6 overflow-x-auto scroll-smooth pb-4 hide-scrollbar">
              {conceptSolutions.map((item) => (
                <a
                  key={item.id}
                  href="#"
                  className="group relative flex-shrink-0 w-[290px] rounded-md overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow"
                >
                  <div className="h-[290px] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.label}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="text-center py-5 bg-white">
                    <p className="text-[#8a949c] text-xs tracking-[0.2em] mb-1">EXPLORE</p>
                    <p className="text-[#1b7ba0] font-bold text-lg">{item.label}</p>
                  </div>
                </a>
              ))}
            </div>

            <button
              onClick={() => scroll(-1)}
              className="absolute -left-4 top-[145px] -translate-y-1/2 w-11 h-11 rounded-full bg-[#1b7ba0] text-white flex items-center justify-center shadow-lg hover:bg-[#146283] transition-colors"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={() => scroll(1)}
              className="absolute -right-4 top-[145px] -translate-y-1/2 w-11 h-11 rounded-full bg-[#1b7ba0] text-white flex items-center justify-center shadow-lg hover:bg-[#146283] transition-colors"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConceptSolutions;
