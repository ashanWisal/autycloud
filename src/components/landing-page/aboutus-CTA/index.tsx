import React from "react";
import AboutUsElisps from "@/public/about-us-images/about-us-elipse.png";
import Image from "next/image";

export default function AboutUsCTA() {
  return (
    <div className="w-full bg-[#1C1353] py-8 sm:py-12 relative overflow-hidden">
      {/* Curved "C" shape background element */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[200px] h-[200px] sm:w-[250px] sm:h-[250px] lg:w-[300px] lg:h-[300px]">
          <Image
            src={AboutUsElisps}
            alt="Decorative Arc"
            width={100}
            height={100}
            className="w-full h-full object-contain opacity-80"
          />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1328px] mx-auto px-4 relative z-10">
        <div className="text-center mb-6">
          <h2 className="font-lato font-bold text-[28px] sm:text-[32px] lg:text-[32px] leading-[44.8px] text-white mb-4 text-center">
            Our Mission
          </h2>
        </div>
        
        <div className="max-w-[800px] mx-auto">
          <p className="font-lato font-normal text-[14px] sm:text-[15px] lg:text-[15px] leading-[21px] text-white text-center">
            Our mission is to simply and modernize vehicle rental management for businesses of all sizes. 
            Helping them operate more efficiently, grow faster, and serve customers better.
          </p>
        </div>
      </div>

      {/* Bottom border line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gray-400"></div>
    </div>
  );
}
