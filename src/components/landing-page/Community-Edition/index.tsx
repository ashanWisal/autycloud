import React from "react";
import Image from "next/image";
import DashboardCar from "@/public/Pricing-Images/Dashboard-Car.png";
import { Doticon } from "../../../../svg";

const CommunityEdition = () => {
  return (
    <div className="container mx-auto px-4 mb-20">
      <div className="flex flex-col lg:flex-row w-full bg-white rounded-3xl shadow-xl overflow-hidden bg-community-frame">
        <div className="lg:w-1/2 text-left p-6 md:p-10 lg:p-20 flex flex-col justify-center">
          <Doticon className="mb-3" />
          <span className="text-[#151418] font-lato font-semibold text-[20px] md:text-[24px] leading-[28px] tracking-normal">
            All Time Free
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Community Edition
          </h2>
          <p className="text-gray-600 mt-4 text-sm md:text-base">
            AutyCloud Community Edition is an all-time free solution to manage
            automobile rental services with ease and precision. It was designed
            to maximize efficiency and simplify processes. This powerful
            platform provides an extensive suite of tools designed specifically
            for rental companies of any size.
          </p>
          <a 
            href="https://www.autycloud.com/Contact-us" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <button className="w-full sm:w-[250px] h-[61px] bg-[#5236FF] hover:bg-[#312099] text-white font-semibold rounded-[16px] shadow-lg transition-all px-6 py-3 mt-6">
             Contact Us
            </button>
          </a>
        </div>

        {/* Right Section */}
        <div className="lg:w-1/2 flex justify-center lg:justify-end items-end mt-10 lg:mt-0">
          <Image  
            src={DashboardCar}
            alt="Dashboard and Car"
            className="w-full max-w-xs md:max-w-md lg:max-w-lg h-auto drop-shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default CommunityEdition;
