import React, { useState, useEffect, useCallback } from "react";
import { Play, ArrowRight, X } from "lucide-react";
import { heroSlides } from "../../data/trueData";

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [videoOpen, setVideoOpen] = useState(null);

  const next = useCallback(() => setCurrent((c) => (c + 1) % heroSlides.length), []);

  useEffect(() => {
    if (videoOpen) return;
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next, videoOpen]);

  return (
    <section className="relative w-full h-[540px] md:h-[620px] overflow-hidden">
      {heroSlides.map((slide, i) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === current ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          style={{ background: slide.bg }}
        >
          <div className="absolute right-0 top-0 h-full w-1/2 hidden md:flex items-center justify-center p-10">
            <img
              src={slide.image}
              alt={slide.title}
              className="max-h-[85%] w-auto object-contain drop-shadow-2xl rounded-lg"
            />
          </div>

          <div className="max-w-[1480px] mx-auto px-6 h-full flex items-center relative z-10">
            <div className="max-w-xl">
              {slide.eyebrow && (
                <p className="text-white/90 font-semibold tracking-[0.22em] text-sm mb-3">
                  {slide.eyebrow}
                </p>
              )}
              <h1 className="text-white font-extrabold text-4xl md:text-[3.1rem] leading-[1.1] mb-8">
                {slide.title}
                {slide.trademark && <sup className="text-xl align-super">&trade;</sup>}
              </h1>
              {slide.ctaType === "video" ? (
                <button
                  onClick={() => setVideoOpen(slide.videoUrl)}
                  className="group inline-flex items-center gap-3 bg-[#1b7ba0] hover:bg-[#146283] text-white font-semibold px-6 py-3 rounded-sm transition-colors"
                >
                  <span className="flex items-center justify-center w-7 h-7 rounded-full bg-white/20 group-hover:bg-white/30 transition-colors">
                    <Play size={14} fill="white" />
                  </span>
                  {slide.cta}
                </button>
              ) : (
                <a
                  href="#"
                  className="group inline-flex items-center gap-2 bg-[#1b7ba0] hover:bg-[#146283] text-white font-semibold px-7 py-3 rounded-sm transition-colors"
                >
                  {slide.cta}
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
              )}
            </div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-[3px] rounded-full transition-all ${
              i === current ? "w-10 bg-white" : "w-6 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

      {videoOpen && (
        <div className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4">
          <button
            onClick={() => setVideoOpen(null)}
            className="absolute top-6 right-6 text-white hover:text-[#7fc4dd] transition-colors"
          >
            <X size={32} />
          </button>
          <div className="w-full max-w-4xl aspect-video">
            <iframe
              className="w-full h-full rounded-lg"
              src={videoOpen + "?autoplay=1"}
              title="True Manufacturing Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default HeroSlider;
