import React from "react";
import "./TrustedCust.css"; // Ensure you have the CSS for animations

const logos = [
  "src/logos/global-logo.webp",
  "src/logos/bms-logo.jpg",
  "src/logos/christ-logo.jpg",
  "src/logos/google-logo.webp",
  "src/logos/swiggy1.png",
  "src/logos/groww-logo.webp",
  "src/logos/microsoft-logo.png"
  
];

function TrustedCustomers() {
  return (
    <section className="bg-[#02153d] py-12">
      <h2 className="text-3xl font-bold text-center text-white mb-6">
        Our Trusted Customers
      </h2>

      {/* Row 1 */}
      <div className="overflow-hidden whitespace-nowrap mb-4">
        <div className="animate-marquee flex gap-12 ">
          {logos.map((logo, i) => (
            <img
              key={`row1-${i}`}
              src={logo}
              alt="Company logo"
              className="h-16 w-auto"
            />
          ))}
        </div>
      </div>

      {/* Row 2 (reverse scroll) */}
      <div className="overflow-hidden whitespace-nowrap">
        <div className="animate-marquee-reverse flex gap-12">
          {logos.map((logo, i) => (
            <img
              key={`row2-${i}`}
              src={logo}
              alt="Company logo"
              className="h-16 w-auto"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustedCustomers;
