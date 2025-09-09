import { featuresHeroSections } from "@/Data/data";
import tickIcon from "@/public/Features-images/checkboxfeatures.png";
import CapterraBadge from "@/public/home-images/Capterra.png";
import GoogleBadge from "@/public/home-images/Google.png";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface FeaturesHeroSectionProps {
  sectionId: string;
  isHomePage?: boolean;
}

const FeaturesHeroSection: React.FC<FeaturesHeroSectionProps> = ({
  sectionId,
  isHomePage = false,
}) => {
  const sectionData = featuresHeroSections.find(
    (section) => section.id === sectionId
  );

  if (!sectionData) {
    return (
      <div className="text-red-600 text-center">
        Error: Feature section not found.
      </div>
    );
  }

  const {
    mainText,
    tagline,
    subText,
    buttonText,
    buttonRoute,
    isBtn,
    secondButtonText,
    secondButtonRoute,
    featureAssuranceList,
    imageSrc,
  } = sectionData as any;

  return (
    <div
      className={`w-full px-4 sm:px-6 md:px-10 pb-10 ${
        isHomePage ? "" : ""
      } bg-white`}
    >
      <div className="flex flex-col lg:flex-row items-center gap-4 sm:gap-6 md:gap-8 lg:gap-16 max-w-7xl mx-auto mt-8 sm:mt-12 md:mt-16 mb-8 sm:mb-12 md:mb-16">
        {/* Left Side */}
        <div className="flex-1 text-left w-full lg:w-auto">
          <h1 className="text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px] font-bold text-[#5236FF] leading-[120%] tracking-[0%] mb-3 sm:mb-4 text-left font-lato">
            {mainText}
          </h1>

          <p className="font-lato font-semibold text-[18px] sm:text-[20px] md:text-[22px] leading-[26px] sm:leading-[28px] md:leading-[30.8px] tracking-[0] text-[#000000] mb-4 sm:mb-6 text-left align-middle">
            {tagline}
          </p>

          <p className="text-[14px] sm:text-[15px] md:text-[16px] font-normal text-[#4D4D4D] leading-[140%] sm:leading-[145%] md:leading-[150%] tracking-[0%] mb-4 sm:mb-6 text-left font-lato">
            {subText}
          </p>

          {/* CTA Buttons */}
          {(isBtn || secondButtonText) && (
            <div className="mt-3 sm:mt-4 flex flex-wrap gap-4">
              {/* First Button */}
              {isBtn && buttonRoute && (
                <Link href={buttonRoute} passHref target="_blank" rel="noopener noreferrer">
                  <button className="w-[140px] sm:w-[160px] md:w-[180px] lg:w-[184px] h-[44px] sm:h-[50px] md:h-[55px] lg:h-[61px] rounded-[12px] sm:rounded-[14px] md:rounded-[16px] bg-[#5236FF] text-white font-lato font-normal text-[14px] sm:text-[15px] md:text-[16px] lg:text-[18px] leading-[20px] sm:leading-[22px] md:leading-[24px] lg:leading-[28px] text-center transition duration-300 hover:bg-[#4129CC] focus:outline-none">
                    {buttonText}
                  </button>
                </Link>
              )}

              {/* Second Button */}
              {secondButtonText && secondButtonRoute && (
                <Link href={secondButtonRoute} passHref target="_blank" rel="noopener noreferrer">
                  <button className="w-[140px] sm:w-[160px] md:w-[180px] lg:w-[184px] h-[44px] sm:h-[50px] md:h-[55px] lg:h-[61px] rounded-[12px] sm:rounded-[14px] md:rounded-[16px] bg-white border !border-[#5236FF] text-[#5236FF] font-lato font-normal text-[14px] sm:text-[15px] md:text-[16px] lg:text-[18px] leading-[20px] sm:leading-[22px] md:leading-[24px] lg:leading-[28px] text-center transition duration-300 hover:bg-[#f0f0ff] focus:outline-none">
                    {secondButtonText}
                  </button>
                </Link>
              )}
            </div>
          )}

          {/* Feature List - Safe Check */}
          {Array.isArray(featureAssuranceList) &&
            featureAssuranceList.length > 0 && (
              <ul className="space-y-1.5 sm:space-y-2 text-left mt-3 sm:mt-4">
                {featureAssuranceList.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-2 sm:gap-3 text-black text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px] leading-[140%] sm:leading-[145%] md:leading-[150%] tracking-[0] align-middle font-lato font-normal"
                  >
                    <Image
                      src={tickIcon}
                      alt="tick"
                      width={16}
                      height={16}
                      className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0"
                    />
                    <span className="flex-1">{item}</span>
                  </li>
                ))}
              </ul>
            )}
               {/* Review Badges - Only show on home page */}
           {isHomePage && (
             <div className="mt-6 sm:mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
               <Image
                 src={GoogleBadge}
                 alt="Google Review Badge"
                 width={120}
                 height={120}
                 className="transform hover:scale-105 transition-transform duration-200"
               />
               <Image
                 src={CapterraBadge}
                 alt="Capterra Review Badge"
                 width={180}
                 height={120}
                 className="transform hover:scale-105 transition-transform duration-200"
               />
             </div>
           )}
        </div>

        {/* Right Side Image */}
        <div className="relative w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl h-[150px] sm:h-[200px] md:h-[250px] lg:h-[350px] mx-auto mt-4 sm:mt-6 lg:mt-0">
          {imageSrc && (
            <Image
              src={imageSrc}
              alt="Feature visual"
              layout="fill"
              objectFit="contain"
              className="w-full h-full"
              priority
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default FeaturesHeroSection;
