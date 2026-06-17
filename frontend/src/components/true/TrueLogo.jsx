import React from "react";
import { Snowflake } from "lucide-react";

// Original custom logo for True Manufacturing (snowflake badge + wordmark)
const TrueLogo = ({ variant = "dark", className = "" }) => {
  const titleColor = variant === "light" ? "text-white" : "text-[#0d2b3e]";
  const subColor = variant === "light" ? "text-white/60" : "text-[#5b7488]";
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden shadow-sm shrink-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2391bb] to-[#0e5e7d]" />
        <Snowflake size={22} strokeWidth={2.5} className="relative text-white" />
      </div>
      <div className="leading-none">
        <span className={`block font-extrabold text-xl tracking-tight ${titleColor}`}>TRUE</span>
        <span className={`block text-[8.5px] font-semibold tracking-[0.26em] mt-0.5 ${subColor}`}>
          MANUFACTURING
        </span>
      </div>
    </div>
  );
};

export default TrueLogo;
