import React from "react";

// True Manufacturing logo (user-provided brand asset)
const LOGO_URL =
  "https://customer-assets.emergentagent.com/job_truem-site/artifacts/p6vkw5ys_logo-true-mfg.webp";

const TrueLogo = ({ className = "" }) => (
  <img
    src={LOGO_URL}
    alt="True Manufacturing"
    className={`h-14 w-auto rounded-md select-none ${className}`}
    draggable="false"
  />
);

export default TrueLogo;
