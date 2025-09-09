import Image from "next/image";
import React from "react";
import Link from "next/link";
import BackgroundImage from "../../../public/about-us-images/gradient.png";
import GroupCar from "../../../public/about-us-images/Group 1171274868.png";

export default function CTA() {
  return (
    <div className="relative w-[90%] max-w-[1328px] mx-auto rounded-[24px] overflow-hidden h-[400px] min-h-[300px] lg:h-[400px]">
      {/* Background image */}
      <Image
        src={BackgroundImage}
        alt="Background gradient"
        layout="fill"
        objectFit="cover"
        className="z-0 rounded-[24px]"
        priority
      />

      {/* Content container */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between h-full w-full px-4 sm:px-6 md:px-10 py-4 lg:py-0">
        {/* Left Image (Tablet + Car) */}
        <div className="w-full lg:w-1/2 flex mb-4 lg:mb-0">
          <Image
            src={GroupCar}
            alt="Tablet and Car"
            width={400}
            height={300}
            className="object-contain"
          />
        </div>

        {/* Text + Button */}
        <div className="text-white text-center lg:text-left w-full lg:w-1/2 space-y-3">
          <h2 className="font-bold font-lato text-[20px] sm:text-[26px] md:text-[30px] lg:text-[32px] leading-[26px] sm:leading-[34px] md:leading-[38px] lg:leading-[40px] text-start">
            Streamline Your Entire Rental Booking Process with AutyCloud
          </h2>

          <p className="text-sm sm:text-base md:text-lg lg:text-lg leading-[22px] sm:leading-[26px] md:leading-[28px] lg:leading-[30px] max-w-2xl mx-auto lg:mx-0 text-start">
            AutyCloud supports all types of rental businesses—manage every interaction from booking to return in one smart platform.
          </p>

          <div className="flex items-start">
            <a 
              href="https://app.autycloud.com/signup" 
              target="_blank" 
              rel="noopener noreferrer"
            >
               <button className="px-8 sm:px-10 md:px-12 lg:px-14 py-3 sm:py-4 md:py-5 lg:py-6 min-w-[200px] sm:min-w-[220px] md:min-w-[240px] lg:min-w-[260px] h-auto rounded-full bg-[#5236FF] text-white font-lato font-semibold text-[16px] sm:text-[17px] md:text-[18px] lg:text-[19px] leading-tight text-center transition duration-300 hover:bg-[#4129CC] focus:outline-none shadow-lg hover:shadow-xl">
                    Start Free Trial
                  </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
