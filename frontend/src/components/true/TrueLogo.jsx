import React from "react";

// Original script-style wordmark for True Manufacturing.
// Inspired by the flowing italic look of a handwritten brand mark,
// designed from scratch (not a copy of any trademarked logo asset).
const TrueLogo = ({ variant = "dark", className = "" }) => {
  const wordColor = variant === "light" ? "text-white" : "text-[#1f2d36]";
  const regColor = variant === "light" ? "text-white/70" : "text-[#1f2d36]/70";
  const subColor = variant === "light" ? "text-white/60" : "text-[#5b7488]";

  return (
    <div className={`flex flex-col leading-none ${className}`}>
      <div className="flex items-start">
        <span
          style={{ fontFamily: "'Kaushan Script', cursive" }}
          className={`text-[2.6rem] leading-[0.8] -rotate-[4deg] origin-bottom-left select-none ${wordColor}`}
        >
          true
        </span>
        <span className={`text-[11px] font-semibold mt-1 ml-0.5 ${regColor}`}>&reg;</span>
      </div>
      <span className={`text-[8.5px] font-semibold tracking-[0.34em] mt-1 ml-0.5 ${subColor}`}>
        MANUFACTURING
      </span>
    </div>
  );
};

export default TrueLogo;
