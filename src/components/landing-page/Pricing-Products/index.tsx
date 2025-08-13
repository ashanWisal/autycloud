"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import whitecheck from "@/public/Pricing-Images/WhitecheckMark.png";
import Checkicon from "@/public/Pricing-Images/checkmark.png";
import { Doticon } from "../../../../svg";
import { WhiteBullet } from "../../../../svg";
import { pricingPlans } from "@/Data/data";

const PricingProducts: React.FC = () => {
  const [isMonthly, setIsMonthly] = useState<boolean>(true);

  return (
    <div className="w-full py-12 flex flex-col items-center">
      <div className="flex justify-center my-6 bg-white w-[241.79px] h-[66.52px] border-[2.59px] rounded-[16px] p-[6px]">
        <button
          onClick={() => setIsMonthly(true)}
          className={`w-1/2 px-6 py-2 text-sm font-bold rounded-[14px] transition-all duration-300 ${
            isMonthly
              ? "bg-[#5236FF] text-white shadow-lg"
              : "text-[#5236FF] bg-white"
          }`}
        >
          Monthly
        </button>
        <button
          onClick={() => setIsMonthly(false)}
          className={`w-1/2 px-6 py-2 text-sm font-bold rounded-[14px] transition-all duration-300 ${
            !isMonthly
              ? "bg-[#5236FF] text-white shadow-lg"
              : "text-[#5236FF] bg-white"
          }`}
        >
          Annually
        </button>
      </div>

      <div className="flex flex-wrap justify-center gap-6">
        {pricingPlans.map((plan) => (
          <div
            key={plan.id}
            className="p-6 rounded-[24px] shadow-lg w-[320px] h-[700px] border-[1px] 
      bg-white text-gray-900 hover:bg-[linear-gradient(180deg,#5236FF_0%,#312099_100%)] 
      hover:text-white group transition-none relative"
          >
            {/* 20% Off Tag - Only show when annual is selected and plan has pricing */}
            {!isMonthly && (plan.id === "basic" || plan.id === "premium" || plan.id === "professional") && (
              <div className="absolute -top-3 -right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg z-10">
                20% OFF
              </div>
            )}

            <div className="relative w-[24px] h-[24px] mb-4">
              <Doticon className="absolute inset-0 group-hover:hidden" />
              <WhiteBullet className="absolute inset-0 hidden group-hover:block" />
            </div>

            <h3 className="text-2xl font-bold">{plan.name}</h3>
            <p className="text-sm">{plan.subLine}</p>

            {plan.monthlyPrice !== null ? (
              <div className="flex items-center mt-4">
                <p className="text-4xl font-bold">
                  ${isMonthly ? plan.monthlyPrice : plan.annuallyPrice}
                </p>
                <p className="text-sm ml-2">{isMonthly ? "/month" : "/year"}</p>
              </div>
            ) : (
              <p className="text-sm mt-4">Contact us for pricing</p>
            )}

            <a 
              href="https://app.autycloud.com/signup" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <button
                className="w-[283px] h-[49px] gap-[10px] rounded-[12px] border-[1.5px] px-[14px] font-bold transition-none 
        bg-white text-[#5236FF] border-[#5236FF] hover:bg-purple-200"
              >
                Get Started
              </button>
            </a>

            {/* Features */}
            <div className="mt-6">
              <h4 className="font-bold">What you will get</h4>
              <ul className="mt-2 space-y-2 text-sm !pl-0">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <div className="relative w-[18px] h-[18px]">
                      <Image
                        src={Checkicon}
                        alt="Check icon"
                        width={18}
                        height={18}
                        className="absolute inset-0 group-hover:hidden"
                      />
                      <Image
                        src={whitecheck}
                        alt="White check icon"
                        width={18}
                        height={18}
                        className="absolute inset-0 hidden group-hover:block"
                      />
                    </div>
                    <div className="ml-2">{feature}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PricingProducts;
