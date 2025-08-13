import React from "react";
import Link from "next/link";
import { featuresCTAData } from "../../../Data/data";

interface FeaturesCTAProps {
  ctaId?: number;
}

export default function FeaturesCTA({ ctaId = 1 }: FeaturesCTAProps) {
  const ctaData =
    featuresCTAData.find((item) => item.id === ctaId) || featuresCTAData[0];

  return (
    <div className="w-full py-6 sm:py-10" style={{ background: 'linear-gradient(170deg, #003DA7 0%, #A4BBDB 100%)' }}>
      <div className="max-w-[1328px] mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-8">
          {/* Text (centered box, left-aligned content) */}
          <div className="w-full lg:w-[70%] mx-auto text-left ml-10">
            <p className="font-lato font-bold text-[18px] sm:text-[20px] leading-[120%] text-white">
              {ctaData.mainText}
            </p>
          </div>

          {/* Button with right margin */}
          <div className="w-full sm:w-auto flex justify-center lg:justify-start">
            <Link href={ctaData.buttonLink} passHref target="_blank" rel="noopener noreferrer">
              <button className="bg-white px-4 py-2 sm:px-5 sm:py-2.5 mr-20 rounded-md transition-all duration-300 hover:bg-gray-100 hover:shadow-md transform hover:scale-[1.02]">
                <span className="font-lato font-normal text-[14px] sm:text-[15px] leading-[24px] text-[#5236FF] text-center">
                  {ctaData.buttonText}
                </span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
