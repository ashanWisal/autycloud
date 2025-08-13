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
              <button className="mt-3 w-[150px] sm:w-[170px] md:w-[180px] h-[44px] sm:h-[50px] md:h-[55px] rounded-[14px] bg-white text-[#5236FF] font-lato text-[16px] sm:text-[17px] leading-[24px] sm:leading-[26px] text-center hover:bg-[#4129CC] hover:text-white transition duration-300">
                Book your Demo
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
