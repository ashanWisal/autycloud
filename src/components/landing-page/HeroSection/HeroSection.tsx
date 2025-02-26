import React from "react";
import Image from "next/image";
import ButtonLink from "../button";
// import { ArrowIcon, PlayIcon} from "../../../../svg";
import { heroSections } from "@/data/data";


interface HeroSectionProps {
  sectionId: string; 
}

const HeroSection: React.FC<HeroSectionProps> = ({ sectionId }) => {
  const sectionData = heroSections.find((section) => section.id === sectionId);

  if (!sectionData) {
    return <div className="text-red-600 text-center">Error: Section data not found.</div>;
  }

  return (
    <div className="sm:pt-20 pb-10 text-center car-animation">
      <div className="m-auto text-[#010101]">
        {sectionData.isBtn && (
          <div className="my-3 mt-5 sm:mt-5">
            <ButtonLink
              className="bg-[rgba(255,255,255,0.15)] rounded-xl backdrop-blur-3xl text-lg font-SFPRO sm:mt-32 button shadow-lg"
              buttonTitle={sectionData.buttonText}
              buttonRoute={sectionData.buttonRoute}
            />
          </div>
        )}

        <h1 className="font-bold text-4xl sm:text-5xl lg:text-[64px] text-[#010101] !font-Roboto">
          {sectionData.mainText}
        </h1>
        <p className="text-[#010101] mt-3 mx-3 lg:mx-0 font-SFPRO text-base md:text-lg sm:text-xl">
          {sectionData.subText}
        </p>

        {/* {sectionData.isBtn && (
          <div className="mt-8 mb-16 font-SFPRO">
            <ButtonLink
              className="bg-[#5236FF] rounded-2xl text-white sm:!text-xl"
              buttonTitle="Start Free Trial"
              buttonRoute={sectionData.buttonRoute}
              icon={ArrowIcon}
            />
            <ButtonLink
              className="bg-[#15192C] rounded-2xl text-white ml-4 sm:!text-xl mt-3"
              buttonTitle="Get Demo"
              buttonRoute={sectionData.buttonRoute}
              icon={PlayIcon}
            />
          </div>
        )} */}

        {/* {sectionData.imageSrc && (
          <div className="pb-44 relative flex justify-center w-full">
            <Image
              src={sectionData.imageSrc}
              width={870}
              height={500}
              alt="Hero Section Image"
              className="shadow-white shadow-xl slide-in"
              priority
            />
          </div>
        )} */}
      </div>
    </div>
  );
};

export default HeroSection;
