import React from 'react'
import Image from 'next/image';
import DashboardImage from "../../../public/home-images/dashboard-img-1.svg";
import { ArrowIcon, PlayIcon } from "../../../../svg";
import ButtonLink from '../button';


const Affordable = () => {
  return (
    <div className="mt-14 py-5  text-center bg-[#F8F9FD] box-bg-img font-SFPRODISPLAYREGULAR">
          <div className=" mt-5 text-[#010101] ">
            <h1 className="font-bold text-3xl  text-[#010101] ">
              Boost Your Business by 80% with RentFLY – Affordable, <br />{" "}
              Efficient Car Rental Solutions!
            </h1>
            <div className="text-lg text-[#010101] mt-2 lg:mx-0 mx-3 font-SFPRODISPLAYREGULAR items-center justify-center mr-5">
            Take your car rental business to new heights with RentFLY! affordable, cutting-edge solution boosts efficiency by 80%,<br></br> helping you maximize profits effortlessly. Join us and experience smarter, faster, and more effective rental management today! <br />{" "}
              dummy text ever since the 1500s,
            </div>
            <div className="mt-8 mb-16 font-SFPRODISPLAYREGULAR">
            <ButtonLink
                  className="bg-[#5236FF] rounded-2xl text-white sm:!text-xl	"
                  buttonTitle="Start Free Trial "
                  buttonRoute={"https://app.autoupscale.com/signup"}
                  icon={ArrowIcon}
                />
                <ButtonLink
                  className="bg-[#15192C] rounded-2xl text-white ml-4 sm:!text-xl "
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
