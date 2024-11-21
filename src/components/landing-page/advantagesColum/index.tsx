import Image from "next/image";
import React from "react";
import { Check } from "react-bootstrap-icons";
import { AdvantagesColoumnEntity } from "../objectsFile/Coloumn";

export interface AdvantagesProps {
  Coloumn?: AdvantagesColoumnEntity;
}

const AdvantagesColum: React.FC<AdvantagesProps> = ({ Coloumn }) => {
  return (
    <>
      <div
        className={` lg:flex flex-col mt-5 lg:space-x-3 md:space-x-3 py-4 space-y-5 md:flex rounded-3xl shadow-custom h-[800px] font-SFPRO bg-white box-bg-img ${Coloumn?.className}`}
      >
        <div className="  w-full ml-6 lg:px-5 xl:px-5 2xl:px-5 px-3 lg:mt-0 font-SFPRO  ">
          <div className=" bg-[#ebecff] text-[#5236FF] inline-block text-sx rounded-xl px-3 font-semibold font-SFPRODISPLAYREGULAR ">
            {Coloumn?.advantagesTag}
          </div>
          <div className="mt-2  lg:text-4xl text-3xl font-bold text-black font-SFPRODISPLAYREGULAR ">
            {Coloumn?.advantagesTitle}
          </div>
          <div className="text-[#010101] mt-3 mr-4 ">
            {Coloumn?.advantagesExplaination}
            <div className="extra-content mt-3">
              {!!Coloumn?.additionals?.length &&
                <ul className="list-disc">
                  {Coloumn?.additionals?.map((v, i) => (
                    <li key={i}> {v} </li>
                  ))}
                </ul>
              }
              <p>{Coloumn?.advantagesPara}</p>
            </div>
          </div>
          {/* <hr className="bg-gray-500 my-4" /> */}
          <div className="flex mt-6 flex-col sm:flex-row">
            <div className="w-full sm:w-1/2 flex items-center text-sm font-semibold text-gray-700 ">
              <div className="sm:bg-[#F1EFFF] py-2 px-3 rounded-full">
                <Check className="text-blue-500 text-3xl inline-block" />
                {Coloumn?.optionsOne}
              </div>
            </div>
            <div className="w-full sm:w-1/2 flex items-center text-sm font-semibold text-gray-700 ">
              <div className="sm:bg-[#F1EFFF] py-2 px-3 rounded-full">
                <Check className="text-blue-500 text-3xl inline-block" />
                {Coloumn?.optionsTwo}
              </div>
            </div>
          </div>
          <div className="flex mt-2 flex-col sm:flex-row">
            <div className="w-full sm:w-1/2  flex items-center text-sm font-semibold text-gray-700 ">
              <div className="sm:bg-[#F1EFFF] py-2 px-3 rounded-full">
                <Check className="text-blue-500 text-3xl inline-block" />
                {Coloumn?.optionsThree}
              </div>
            </div>
            <div className="w-full sm:w-1/2 flex items-center text-sm font-semibold text-gray-700 ">
              <div className="sm:bg-[#F1EFFF] py-2 px-3 rounded-full">
                <Check className="text-blue-500 text-3xl inline-block" />
                {Coloumn?.optionsFour}
              </div>
            </div>
          </div>
        </div>
        <div className=" w-full lg:px-5 2xl:px-5 xl:px-5 px-3 mt-5 lg:mt-0 m-0">
          {Coloumn?.advantagesImage && (
            <div className="p-4  rounded-2xl">
              <Image className="w-100 " src={Coloumn?.advantagesImage} alt="" />
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AdvantagesColum;
