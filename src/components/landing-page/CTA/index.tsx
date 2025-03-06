import Image from "next/image";
import React from "react";
import Link from "next/link";
import CTAsite from "../../../public/Global-Images/CTA-Site.svg";

export default function CTA() {
  return (
    <div className="relative w-[90%] max-w-[1328px] mx-auto h-[300px] sm:h-[400px] md:h-[500px] lg:h-[520px] overflow-hidden rounded-[24px]">
      <Image
        src={CTAsite}
        alt="Footer illustration"
        layout="fill"
        objectFit="cover"
        className="rounded-[24px]"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
        <p className="w-full max-w-[800px] text-white font-lato font-bold text-[20px] sm:text-[28px] md:text-[32px] lg:text-[36px] leading-[28px] sm:leading-[36px] md:leading-[42px] lg:leading-[48px] px-4">
          Start increasing vehicle utilization by up to 40% with our AI-driven
          SmartOptimizer
        </p>

        <Link href="/Contact-us" passHref>
          <button className="mt-6 w-[160px] sm:w-[180px] md:w-[184px] h-[50px] sm:h-[55px] md:h-[61px] rounded-[16px] bg-[#5236FF] text-white font-lato font-normal text-[16px] sm:text-[18px] leading-[24px] sm:leading-[28px] text-center transition duration-300 hover:bg-[#4129CC]">
            Start Free Trial
          </button>
        </Link>
      </div>
    </div>
  );
}
