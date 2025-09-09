import React from "react";
import ButtonLink from "../button";

const AboutChooseUs: React.FC = () => {
  return (
    <section className="bg-[#EBEFFF] py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl text-center">
        {/* Main Heading */}
        <h2 className="font-lato font-bold text-[24px] sm:text-[28px] md:text-[32px] leading-[33.6px] sm:leading-[39.2px] md:leading-[44.8px] text-[#5236FF] mb-4 sm:mb-6 text-center">
          Why Choose Us
        </h2>
        
        {/* Description Text */}
        <p className="font-lato font-normal text-[13px] sm:text-[14px] md:text-[15px] leading-[18.2px] sm:leading-[19.6px] md:leading-[21px] text-[#4D4D4D] mb-6 sm:mb-8 px-2 sm:px-4 md:px-8 text-center">
          We offer an all-in-one platform that is easy to use and tailored to the needs of car rental businesses. No Complicated Setup, no longer contracts, Just Results
        </p>
        
        {/* Call-to-Action Button */}
        <div className="flex justify-center">
          <ButtonLink
            buttonTitle="Sign Up For Free Trial  "
            buttonRoute="https://app.autycloud.com/signup"
            className="w-[140px] sm:w-[160px] md:w-[180px] lg:w-[184px] h-[44px] sm:h-[50px] md:h-[55px] lg:h-[61px] rounded-[12px] sm:rounded-[14px] md:rounded-[16px] bg-[#5236FF] text-white font-lato font-normal text-[14px] sm:text-[15px] md:text-[16px] lg:text-[18px] leading-[20px] sm:leading-[22px] md:leading-[24px] lg:leading-[28px] text-center transition duration-300 hover:bg-[#4129CC] focus:outline-none"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutChooseUs;
