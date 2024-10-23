import { StaticImport } from "next/dist/shared/lib/get-img-props";
import Image, { StaticImageData } from "next/image";
import React from "react";
import { Check } from "react-bootstrap-icons";
import { GiTick } from "react-icons/gi";
export interface AdvantagesProps {
  advantagesTitle?: string;
  advantagesExplaination?: string;
  advantagesImage?: StaticImageData;
  className?: string;
  advantagesTag?: string;
  advantagesPara?: string;
  additionals?: string[];
  optionsOne?: string;
  optionsTwo?: string;
  optionsThree?:string;
  optionsFour?: string;
  
}
const Advantages = (props: AdvantagesProps) => {
  return (
    <>
      <div
        className={`lg:flex  mt-5 lg:space-x-3 md:space-x-3  space-y-5 md:flex rounded-3xl shadow-custom font-SFPRODISPLAYREGULAR ${props?.className}`}
      >
        <div className="lg:w-1/2 md:w-1/2 w-full  lg:px-5 xl:px-5 2xl:px-5 px-3 mt-5 lg:mt-0 font-SFPRODISPLAYREGULAR">
          <div className=" bg-[#ebecff] text-[#5236FF] inline-block text-sx rounded-xl px-3 font-semibold font-SFPRODISPLAYREGULAR ">
            {props?.advantagesTag}
          </div>
          <div className="mt-2  lg:text-4xl text-3xl font-bold text-black font-SFPRODISPLAYREGULAR">
            {props?.advantagesTitle}
          </div>
          <div className="text-[#010101] mt-3 font-SFPRODISPLAYREGULAR">
            {props?.advantagesExplaination}
              <div className="extra-content mt-3 font-SFPRODISPLAYREGULAR">
                {!!props?.additionals?.length &&
                <ul className="list-disc">
                  {props?.additionals?.map((v, i) => (
                    <li key={i}> {v} </li>
                  ))}
                </ul>
              }
                <p>{props?.advantagesPara}</p>
              </div>
          </div>
          {/* <hr className="bg-gray-500 my-4" /> */}
          <div className="flex mt-6 font-SFPRODISPLAYREGULAR">
            <div className="w-1/2 flex items-center text-sm font-semibold text-gray-700 ">
              <div className="bg-[#F1EFFF] py-2 px-3 rounded-full">
              <Check className="text-blue-500 text-3xl inline-block" />
              {props?.optionsOne}
              </div>
            </div>
            <div className="w-1/2 flex items-center text-sm font-semibold text-gray-700 font-SFPRODISPLAYREGULAR ">
            <div className="bg-[#F1EFFF] py-2 px-3 rounded-full">
              <Check className="text-blue-500 text-3xl inline-block" />
              {props?.optionsTwo}
              </div>
            </div>
          </div>
          <div className="flex mt-2">
            <div className="w-1/2 flex items-center text-sm font-semibold text-gray-700 ">
            <div className="bg-[#F1EFFF] py-2 px-3 rounded-full">
              <Check className="text-blue-500 text-3xl inline-block" />
              {props?.optionsThree}
              </div>
            </div>
            <div className="w-1/2 flex items-center text-sm font-semibold text-gray-700 ">
            <div className="bg-[#F1EFFF] py-2 px-3 rounded-full">
              <Check className="text-blue-500 text-3xl inline-block" />
             {props?.optionsFour}
             </div>
            </div>
          </div>
        </div>
        <div className="lg:w-1/2 md:w-1/2 w-full lg:px-5 2xl:px-5 xl:px-5 px-3 mt-5 lg:mt-0 m-0">
          {props?.advantagesImage && (
            <div className="p-4  rounded-2xl">
            <Image className="w-100 " src={props?.advantagesImage} alt="" />
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Advantages;
