import React from "react";
import Image from "next/image";
import DashboardImage from "../../../public/home-images/dashboard-img-1.svg";
import { ArrowIcon, PlayIcon } from "../../../../svg";
import ButtonLink from "../button";
import BoostImg from "../../../public/home-images/BoostImg.png"
const Boost = () => {
  return (
    <div className="mx-3 lg:mx-5 bg-white py-32">
      <div className="container bg-[#F1EFFF] rounded-[32px] flex flex-col lg:flex-row p-0">
        <div className=" w-full lg:w-[60%] p-[10px] lg:!p-10">
          <h1 className="text-4xl lg:text-5xl text-[#010101] font-SFPRO  ">
            Boost Your Business by 80% with RentFLY – Affordable, Efficient Car
            Rental Solutions!
          </h1>
          <div className="text-sm text-[#010101] mt-6 font-light font-SFPRO mr-5">
            Grow your business with RentFLY’s cost-effective car rental
            services. Enjoy flexible options, great <br /> support, and up to
            80% improved efficiency in managing your transportation needs.
          </div>
          <div className="mt-8 font-SFPRO flex justify-center lg:justify-start ">
            <ButtonLink
              className="bg-[#5236FF] rounded-2xl text-white text-lg lg:text-xl mr-2 lg:mr-5 "
              buttonTitle="Start Free Trial"
              buttonRoute={"https://app.autoupscale.com/signup"}
              icon={ArrowIcon}
            />
            <ButtonLink
              className="bg-[#15192C] rounded-2xl text-white text-lg  lg:text-xl   "
              buttonTitle="Get Demo"
              buttonRoute={"https://app.autoupscale.com/signup"}
              icon={PlayIcon}
            />
          </div>
        </div>
        <div className="w-full lg:w-[55%] flex justify-end lg:justify-end items-end mt-8 lg:mt-0">
          <Image
            src={BoostImg}
            width={800}
            alt="DashboardImage"
            className=" border-[#b5b6bb42] "
          />
        </div>
      </div>
    </div>
  );
};

export default Boost;
