import React from 'react';
import Image from 'next/image';
import DashboardImage from "../../../public/home-images/dashboard-img-1.svg";
import { ArrowIcon, PlayIcon } from "../../../../svg";
import ButtonLink from '../button';


const Business = () => {
  return (
    <div className="py-5  text-center">
            <div className=" m-auto mt-4 text-[#010101]">
              <div className="my-3">
                <ButtonLink
                  className="bg-[rgba(255,255,255,0.15)] rounded-xl backdrop-blur-3xl"
                  buttonTitle="The Best CRM System is Out Now! "
                  buttonRoute={"https://app.autoupscale.com/signup"}
                />
              </div>
              <h1 className="font-bold text-7xl  text-[#010101]">
                Drive Your Business <br /> Forward with Seamless Car <br /> Rental
                Management!
              </h1>
              <div className="text-sm text-[#010101] mt-2 lg:mx-0 mx-3">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry,s standard dummy <br />
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book.
              </div>
              <div className="mt-8 mb-16">
                <ButtonLink
                  className="bg-[#5236FF] rounded-lg text-white"
                  buttonTitle="Start Free Trial"
                  buttonRoute={"https://app.autoupscale.com/signup"}
                  icon={ArrowIcon}
                />
                <ButtonLink
                  className="bg-[#15192C] rounded-lg text-white ml-4"
                  buttonTitle="Get Demo"
                  buttonRoute={"https://app.autoupscale.com/signup"}
                  icon={PlayIcon}
                />
              </div>
            </div>
            <div className="pb-24">
              <div className="image absolute flex justify-center w-full">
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

export default Business
