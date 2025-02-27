import React from "react";
import Image from "next/image";
import { CustomerAccManagement, CustomerInfo } from "@/data/data";
import { Editicon, MailIconGray, SmartPhone } from "../../../../svg";

export default function CustomerAccountManagement() {
  return (
    <div className="container mx-auto p-6">
      <div className="flex flex-wrap justify-evenly gap-6">
        {CustomerAccManagement.map((data, index) => (
          <div
            key={index}
            className="flex flex-col items-center w-full sm:w-[32%] lg:w-[30%] border border-[#F1F1F4] rounded-[24px] p-6 bg-white shadow-md 
            bg-[linear-gradient(90deg,_rgba(237,_174,_184,_0.1)_0%,_rgba(202,_165,_227,_0.1)_100%)]
            min-h-[400px] flex-grow"
          >
            {index === 1 && data.img && (
              <div className="relative mb-4 w-3/4 mx-auto">
                <Image
                  src={data.img}
                  alt="Illustration"
                  className="object-cover w-full h-auto"
                  layout="responsive"
                />
              </div>
            )}

            <h2 className="text-[24px] font-bold text-[#151418] leading-[32px] mt-2 text-left w-full">
              {index === 0
                ? data.heading
                : index === 1
                  ? data.heading1
                  : data.heading2}
            </h2>

            <p className="text-[#4D4D4D] text-sm leading-[24px] mb-4 text-left w-full">
              {index === 0 ? data.desc : index === 1 ? data.desc1 : data.desc2}
            </p>

            {index === 1 && (
              <div className="flex flex-wrap w-full mt-6 gap-4">
                <div className="flex gap-2">
                  <button className="border border-[#E6E6EB] px-3 py-3 rounded-[100px] bg-white text-sm hover:bg-[#F1F1F4] transition-colors duration-300">
                    {data.btn5}
                  </button>
                  <button className="border border-[#E6E6EB] px-3 py-3 rounded-[100px] bg-white text-sm hover:bg-[#F1F1F4] transition-colors duration-300">
                    {data.btn6}
                  </button>
                </div>

                <div className="flex gap-2">
                  <button className="border border-[#E6E6EB] px-3 py-3 rounded-[100px] bg-white text-sm hover:bg-[#F1F1F4] transition-colors duration-300">
                    {data.btn7}
                  </button>
                  <button className="border border-[#E6E6EB] px-3 py-3 rounded-[100px] bg-white text-sm hover:bg-[#F1F1F4] transition-colors duration-300">
                    {data.btn8}
                  </button>
                </div>
                <button className="border border-[#E6E6EB] px-3 py-3 rounded-[100px] bg-white text-sm hover:bg-[#F1F1F4] transition-colors duration-300">
                  {data.btn9}
                </button>
              </div>
            )}

            {index === 0 && (
              <div className="flex flex-wrap w-full mt-6 gap-3">
                <div className="flex gap-2">
                  <button className="border border-[#E6E6EB] px-3 py-3 rounded-[100px] bg-white text-sm hover:bg-[#F1F1F4] transition-colors duration-300">
                    {data.btn1}
                  </button>
                  <button className="border border-[#E6E6EB] px-3 py-3 rounded-[100px] bg-white text-sm hover:bg-[#F1F1F4] transition-colors duration-300">
                    {data.btn2}
                  </button>
                </div>

                <button className="border border-[#E6E6EB] px-3 py-3 rounded-[100px] bg-white text-sm hover:bg-[#F1F1F4] transition-colors duration-300">
                  {data.btn3}
                </button>
                <button className="border border-[#E6E6EB] px-3 py-3 rounded-[100px] bg-white text-sm hover:bg-[#F1F1F4] transition-colors duration-300">
                  {data.btn4}
                </button>
              </div>
            )}

            {index === 0 && CustomerInfo && (
              <div className="mt-6 w-full text-center flex flex-col bg-white items-center justify-center px-4 sm:px-6 md:px-8 rounded-[12px]">
                <div className="text-[#4D4D4D] w-full mt-6 flex items-center justify-between">
                  <h1 className="text-[16px] sm:text-[18px] md:text-[20px] font-bold">
                    <span className="text-left">{CustomerInfo.About}</span>
                  </h1>
                  <Editicon />
                </div>
                <div className="w-[320px] h-px border border-[#F1F1F4]"></div>

                <div className="flex flex-col items-center justify-center text-center mt-4">
                  <Image
                    src={CustomerInfo.img}
                    alt="Customer"
                    className="object-cover sm:w-[50%] md:w-[45%] lg:w-[55%] h-auto mb-6 rounded-full"
                  />

                  <p className="font-bold text-[14px] sm:text-[20px] md:text-[22px] leading-[16px] max-w-[250px]">
                    {CustomerInfo.name}
                  </p>

                  <p className="flex items-center space-x-1">
                    <MailIconGray />
                    <span className="text-xs sm:text-sm md:text-base leading-[14px] truncate max-w-[180px]">
                      {CustomerInfo.mail}
                    </span>
                  </p>

                  <p className="flex items-center space-x-2">
                    <SmartPhone />
                    <span className="text-sm sm:text-base md:text-lg leading-[16px]">
                      {CustomerInfo.phone}
                    </span>
                  </p>
                </div>
              </div>
            )}

            {index === 2 && (
              <>
                <div className="grid grid-cols-2 gap-4 w-full mt-4">
                  {[
                    data.btn10,
                    data.btn11,
                    data.btn12,
                    data.btn13,
                    data.btn14,
                  ].map((btn, i) => (
                    <button
                      key={i}
                      className="border border-[#F1F1F4] py-2 bg-white rounded-[24px] w-full text-sm hover:bg-[#F1F1F4] transition-colors duration-300"
                    >
                      {btn}
                    </button>
                  ))}
                </div>
                {data.img && (
                  <Image
                    src={data.img}
                    alt="Illustration"
                    className="object-cover w-full h-auto mt-4 mb-4"
                  />
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
