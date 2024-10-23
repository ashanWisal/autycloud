import React from 'react'
import Image from 'next/image';
import DashboardImage from "../../../public/home-images/dashboard-img-1.svg";
import { ArrowIcon, PlayIcon } from "../../../../svg";
import ButtonLink from '../button';


const Affordable = () => {
  return (
    <div className="mt-5 py-5  text-center bg-[#F8F9FD] box-bg-img font-SFPRODISPLAYREGULAR">
          <div className=" mt-4 text-[#010101]">
            <h1 className="font-bold text-3xl  text-[#010101]">
              Boost Your Business by 80% with RentFLY – Affordable, <br />{" "}
              Efficient Car Rental Solutions!
            </h1>
            <div className="text-sm text-[#010101] mt-2 lg:mx-0 mx-3 font-SFPRODISPLAYREGULAR">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry,s standard <br />{" "}
              dummy text ever since the 1500s,
            </div>
            <div className="mt-8 mb-16">
            <ButtonLink
                  className="bg-[#5236FF] rounded-lg text-white text-lg font-SFPRODISPLAYREGULAR"
                  buttonTitle="Start Free Trial"
                  buttonRoute={"https://app.autoupscale.com/signup"}
                  icon={ArrowIcon}
                />
                <ButtonLink
                  className="bg-[#15192C] rounded-lg text-white ml-4 "
                  buttonTitle="Get Demo"
                  buttonRoute={"https://app.autoupscale.com/signup"}
                  icon={PlayIcon}
                />
            </div>
          </div>
          <div className="">
            <div className="image flex justify-center w-full">
              <Image
                src={DashboardImage}
                width={800}
                alt="DashboardImage"
                className="shadow-white border-[1px] border-[#b5b6bb42] shadow-xl rounded-xl"
              />
            </div>
          </div>
        </div>
  )
}

export default Affordable
