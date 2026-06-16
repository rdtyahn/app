import React, { useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { conceptSolutions } from "../mock";

const ConceptSolutions = () => {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 380, behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1500px] mx-auto px-6">
        <div className="grid lg:grid-cols-[320px_1fr] gap-10 items-center">
          {/* Left text */}
          <div>
            <h2 className="text-[#2b3641] font-extrabold text-3xl mb-5">Concept Solutions</h2>
            <p className="text-[#5a6670] leading-relaxed mb-6">
              True provides diverse units to suit your needs and our line of products is ready to
              support you with innovative designs and the coldest holding temperatures.
            </p>
            <a
              href="#"
              className="group inline-flex items-center gap-2 text-[#1b7ba0] font-bold tracking-wide"
            >
              VIEW ALL
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Right carousel */}
          <div className="relative">
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto scroll-smooth pb-4 hide-scrollbar"
            >
              {conceptSolutions.map((item) => (
                <a
                  key={item.id}
                  href="#"
                  className="group relative flex-shrink-0 w-[300px] rounded-md overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow"
                >
                  <div className="h-[300px] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.label}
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
              className="absolute -left-4 top-[150px] -translate-y-1/2 w-11 h-11 rounded-full bg-[#1b7ba0] text-white flex items-center justify-center shadow-lg hover:bg-[#146283] transition-colors"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={() => scroll(1)}
              className="absolute -right-4 top-[150px] -translate-y-1/2 w-11 h-11 rounded-full bg-[#1b7ba0] text-white flex items-center justify-center shadow-lg hover:bg-[#146283] transition-colors"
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
