import React from "react";
import { assets } from "../../assets/assets";

const Companies = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center py-16 px-6 md:px-14 lg:px-36 bg-[#F8F4FF]">
      <p className="text-[#6B5B7E] text-sm md:text-base font-medium tracking-wide text-center mb-10">
        Empowering learners with skills trusted by leading global companies
      </p>

      <div className="w-full flex flex-wrap items-center justify-center gap-10 md:gap-16">
        <img
          src={assets.microsoft_logo}
          alt="Microsoft"
          className="w-20 md:w-28 object-contain hover:scale-110 transition-all duration-300"
        />

        <img
          src={assets.walmart_logo}
          alt="Walmart"
          className="w-20 md:w-28 object-contain hover:scale-110 transition-all duration-300"
        />

        <img
          src={assets.accenture_logo}
          alt="Accenture"
          className="w-20 md:w-28 object-contain hover:scale-110 transition-all duration-300"
        />

        <img
          src={assets.adobe_logo}
          alt="Adobe"
          className="w-20 md:w-28 object-contain hover:scale-110 transition-all duration-300"
        />

        <img
          src={assets.paypal_logo}
          alt="PayPal"
          className="w-20 md:w-28 object-contain hover:scale-110 transition-all duration-300"
        />
      </div>
    </div>
  );
};

export default Companies;
