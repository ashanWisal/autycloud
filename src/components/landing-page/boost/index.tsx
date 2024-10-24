
import React from "react";
import Image from "next/image";
import DashboardImage from "../../../public/home-images/dashboard-img-1.svg";
import { ArrowIcon, PlayIcon } from "../../../../svg";
import ButtonLink from "../button";

const Boost = () => {
  return (
    <div className=" mx-5 lg:mx-0 bg-white py-32">
      <div className="container bg-[#F1EFFF] rounded-[32px] flex">
        <div className="w-[60%] p-10">
          <h1 className=" text-5xl  text-[#010101] font-SFPRODISPLAYREGULAR">
            Boost Your Business by 80% with RentFLY – Affordable, Efficient Car
            Rental Solutions!
          </h1>
          <div className="text-sm text-[#010101] mt-6  font-light font-SFPRODISPLAYREGULAR mr-5">
            Grow your business with RentFLY,s cost-effective car rental
            services. Enjoy flexible options, great <br /> support, and up to
            80% improved efficiency in managing your transportation needs.
          </div>
          <div className="mt-8 font-SFPRODISPLAYREGULAR">
            <ButtonLink
              className="bg-[#5236FF] rounded-2xl text-white !text-xl	"
              buttonTitle="Start Free Trial "
              buttonRoute={"https://app.autoupscale.com/signup"}
              icon={ArrowIcon}
            />
            <ButtonLink
              className="bg-[#15192C] rounded-2xl text-white ml-4 !text-xl "
              buttonTitle="Get Demo"
              buttonRoute={"https://app.autoupscale.com/signup"}
              icon={PlayIcon}
            />
          </div>
        </div>
        <div className="w-[40%] flex justify-end items-end">
          <Image
            src={DashboardImage}
            width={800}
            alt="DashboardImage"
            className="shadow-white border-[1px] border-[#b5b6bb42] shadow-xl rounded-xl"
          />
        </div>
      </div>
    </div>
  );
};

export default Boost;
