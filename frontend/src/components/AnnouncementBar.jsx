import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

const AnnouncementBar = () => (
  <div className="bg-[#d7dadc] text-[#2b3641] text-center py-2.5 text-[13px] tracking-wide">
    <a href="#" className="font-bold underline hover:text-[#1b7ba0] transition-colors">
      CLICK HERE
    </a>{" "}
    TO REGISTER YOUR TRUE PRODUCT
  </div>
);

export const CookieBanner = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem("true_cookie_dismissed");
    if (!dismissed) {
      const t = setTimeout(() => setShow(true), 1200);
      return () => clearTimeout(t);
    }
  }, []);

  const dismiss = () => {
    localStorage.setItem("true_cookie_dismissed", "1");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[90] w-[340px] bg-white rounded-md shadow-2xl border border-gray-200 p-5">
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-bold text-[#2b3641]">We value your privacy</h4>
        <button onClick={dismiss} className="text-gray-400 hover:text-gray-700 transition-colors">
          <X size={18} />
        </button>
      </div>
      <p className="text-[#5a6670] text-sm leading-relaxed mb-3">
        This website or its third-party tools process personal data. You can opt out of the sale of
        your personal information by clicking on the link below.
      </p>
      <button onClick={dismiss} className="text-[#1b7ba0] text-sm font-semibold underline">
        Do Not Sell or Share My Personal Information
      </button>
    </div>
  );
};

export default AnnouncementBar;
