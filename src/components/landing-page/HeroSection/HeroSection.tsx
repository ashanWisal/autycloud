import React from "react";
import ButtonLink from "../button";
import { heroSections } from "@/Data/data";

interface HeroSectionProps {
  sectionId: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({ sectionId }) => {
  const sectionData = heroSections.find((section) => section.id === sectionId);

  if (!sectionData) {
    return (
      <div className="text-red-600 text-center">
        Error: Section data not found.
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-10 lg:px-20 xl:px-40 text-center car-animation pt-10 sm:pt-20 pb-10">
      <div className="max-w-5xl mx-auto mt-20">
        
        {sectionData.isBtn && (
          <div className="mt-4 sm:mt-6">
            <ButtonLink
              className="w-full sm:w-[325px] h-[50px] sm:h-[56px] rounded-[12px] border border-[rgba(255,255,255,0.15)] backdrop-blur-[24px] 
                 shadow-md font-lato font-normal text-[16px] leading-[28px] text-center bg-[rgba(255,255,255,0.15)]"
              buttonTitle={sectionData.buttonText}
              buttonRoute={sectionData.buttonRoute}
            />
          </div>
        )}

        {/* Main Heading */}
        <h1 className="font-lato font-bold text-[32px] sm:text-[40px] lg:text-[48px] tracking-wide text-center text-[#151418] mt-6 sm:mt-8">
          {sectionData.mainText}
        </h1>

        {/* Subtext */}
        <p className="font-lato font-normal text-[16px] sm:text-[18px] leading-[26px] sm:leading-[28px] text-[#4D4D4D] mt-3 px-2 sm:px-6 lg:px-20">
          {sectionData.subText}
        </p>
      </div>
    </div>
  );
};

export default HeroSection;