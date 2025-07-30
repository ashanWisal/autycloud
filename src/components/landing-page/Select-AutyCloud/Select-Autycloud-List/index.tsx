import React from "react";
import Image from "next/image";
import { SelectAutyCloud } from "@/Data/data";

export default function Card() {
  return (
    <div className="container mx-auto p-6">
      <div className="flex flex-wrap justify-evenly gap-6">
        {SelectAutyCloud.map((data, index) => (
          <div
            key={index}
            className="flex flex-col items-center w-full sm:w-[32%] lg:w-[30%] border border-[#F1F1F4] rounded-[24px] p-6 bg-white shadow-md bg-[linear-gradient(90deg,_rgba(237,_174,_184,_0.1)_0%,_rgba(202,_165,_227,_0.1)_100%)]"
          >
            {(index === 0 || index === 2) && data.img && (
              <div className="relative mb-4 w-full">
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
                  <button
                    className="border border-[#E6E6EB] px-3 py-3 rounded-[100px] bg-white text-sm hover:bg-[#F1F1F4] transition-colors duration-300 
      text-center"
                  >
                    {data.btn5}
                  </button>

                  <button
                    className="border border-[#E6E6EB] px-3 py-3 rounded-[100px] bg-white text-sm hover:bg-[#F1F1F4] transition-colors duration-300 
      text-center"
                  >
                    {data.btn6}
                  </button>
                </div>

                <div className="flex gap-1">
                  <button
                    className="border border-[#E6E6EB] px-3 py-3 rounded-[100px] bg-white text-sm hover:bg-[#F1F1F4] transition-colors duration-300 
    text-center"
                  >
                    {data.btn7}
                  </button>

                  <button
                    className="border border-[#E6E6EB] px-3 py-3 rounded-[100px] bg-white text-sm hover:bg-[#F1F1F4] transition-colors duration-300 
      text-center"
                  >
                    {data.btn8}
                  </button>
                </div>
                {data.img && (
                  <div className="relative mt-16 w-full sm:w-[120%] lg:w-[130%] mx-auto">
                    <Image
                      src={data.img}
                      alt="Illustration"
                      className="object-cover w-full h-auto scale-110"
                      layout="responsive"
                    />
                  </div>
                )}
              </div>
            )}

            {index === 0 && (
              <div className="flex flex-wrap w-full mt-6 gap-3">
                <div className="flex gap-2">
                  <button className="border border-[#E6E6EB] px-3 py-3 rounded-[100px] bg-white text-sm hover:bg-[#F1F1F4] transition-colors duration-300  text-center">
                    {data.btn1}
                  </button>

                  <button className="border border-[#E6E6EB] px-3 py-3 rounded-[100px] bg-white text-sm hover:bg-[#F1F1F4] transition-colors duration-300 text-center">
                    {data.btn2}
                  </button>
                </div>

                <button className="border border-[#E6E6EB] px-3 py-3 rounded-[100px] bg-white text-sm hover:bg-[#F1F1F4] transition-colors duration-300 text-center">
                  {data.btn3}
                </button>

                <button className="border border-[#E6E6EB] px-3 py-3 rounded-[100px] bg-white text-sm hover:bg-[#F1F1F4] transition-colors duration-300 text-center">
                  {data.btn4}
                </button>
              </div>
            )}

            {index === 2 && (
              <>
                <div className="hidden md:flex flex-col items-center w-full max-w-[600px] mx-auto">
                  <div className="flex gap-2 w-full ">
                    <button className="border border-[#F1F1F4] py-2 text-sm rounded-[24px] bg-white w-[140px] md:w-[170px] h-[40px] md:h-[50px] hover:bg-[#F1F1F4] transition-colors duration-300">
                      {data.btn9}
                    </button>
                    <button className="border border-[#F1F1F4] py-2 text-sm rounded-[24px] bg-white w-[140px] md:w-[120px] h-[40px] md:h-[50px] hover:bg-[#F1F1F4] transition-colors duration-300">
                      {data.btn10}
                    </button>
                    <button className="border border-[#F1F1F4] py-2 text-sm rounded-[24px] bg-white w-[140px] md:w-[120px] h-[40px] md:h-[50px] hover:bg-[#F1F1F4] transition-colors duration-300">
                      {data.btn11}
                    </button>
                  </div>

                  <div className="flex gap-2 w-full  mt-2">
                    <button className="border border-[#F1F1F4] py-2 text-sm rounded-[24px] w-[140px] md:w-[120px] h-[40px] md:h-[50px] bg-white hover:bg-[#F1F1F4] transition-colors duration-300">
                      {data.btn12}
                    </button>
                    <button className="border border-[#F1F1F4] py-2 text-sm rounded-[24px] w-[140px] md:w-[120px] h-[40px] md:h-[50px] bg-white hover:bg-[#F1F1F4] transition-colors duration-300">
                      {data.btn13}
                    </button>
                  </div>
                </div>

                <div className="block md:hidden w-full">
                  <div className="flex flex-wrap gap-2 w-full ">
                    <div className="flex w-full gap-2">
                      <button className="border border-[#F1F1F4] py-2 text-sm rounded-[24px] w-full sm:w-[140px] md:w-[170px] h-[40px] sm:h-[45px] md:h-[50px] bg-white hover:bg-[#F1F1F4] transition-colors duration-300">
                        {data.btn9}
                      </button>
                      <button className="border border-[#F1F1F4] py-2 text-sm rounded-[24px] w-full sm:w-[140px] md:w-[120px] h-[40px] sm:h-[45px] md:h-[50px] bg-white hover:bg-[#F1F1F4] transition-colors duration-300">
                        {data.btn10}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 w-full justify-center mt-2">
                    <div className="flex w-full gap-2">
                      <button className="border border-[#F1F1F4] py-2 text-sm rounded-[24px] w-full sm:w-[140px] md:w-[120px] h-[40px] sm:h-[45px] md:h-[50px] bg-white hover:bg-[#F1F1F4] transition-colors duration-300">
                        {data.btn11}
                      </button>
                      <button className="border border-[#F1F1F4] py-2 text-sm rounded-[24px] w-full sm:w-[140px] md:w-[120px] h-[40px] sm:h-[45px] md:h-[50px] bg-white hover:bg-[#F1F1F4] transition-colors duration-300">
                        {data.btn12}
                      </button>
                    </div>
                    <button className="border border-[#F1F1F4] py-2 text-sm rounded-[24px] w-full sm:w-[140px] md:w-[120px] h-[40px] sm:h-[45px] md:h-[50px] bg-white hover:bg-[#F1F1F4] transition-colors duration-300">
                      {data.btn13}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
