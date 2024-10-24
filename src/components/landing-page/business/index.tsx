import React from 'react';
import Image from 'next/image';
import DashboardImage from "../../../public/home-images/dashboard-img-1.svg";
import { ArrowIcon, PlayIcon } from "../../../../svg";
import ButtonLink from '../button';


const Business = () => {
  return (
    <div className="py-5  text-center">
            <div className=" m-auto mt-4 text-[#010101] font-SFPRODISPLAYREGULAR">
              <div className="my-3 mt-5">
                <ButtonLink
                  className="bg-[rgba(255,255,255,0.15)] rounded-xl backdrop-blur-3xl text-lg font-SFPRODISPLAYREGULAR"
                  buttonTitle="The Best CRM System is Out Now! "
                  buttonRoute={"https://app.autoupscale.com/signup"}
                />
              </div>
              <h1 className="font-bold text-7xl  text-[#010101] ">
                Drive Your Business <br /> Forward with Seamless Car <br /> Rental
                Management!
              </h1>
              <div className=" text-[#010101] mt-2 lg:mx-0 mx-3 font-SFPRODISPLAYREGULAR text-lg">
              Streamline your car rental operations with ease. Our solution ensures efficient management,  saving you time and enhancing <br />your  business growth.Experience hassle-free service and focus on what truly matters—growing your business!
              </div>
              <div className="mt-8 mb-16 font-SFPRODISPLAYREGULAR">
                <ButtonLink
                  className="bg-[#5236FF] rounded-2xl text-white !text-xl			"
                  buttonTitle="Start Free Trial "
                  buttonRoute={"https://app.autoupscale.com/signup"}
                  icon={ArrowIcon}
                />
                <ButtonLink
                  className="bg-[#15192C] rounded-2xl text-white ml-4 !text-xl 	"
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
                  className="shadow-white  shadow-xl "
                />
              </div>
            </div>
          </div>
  )
}

export default Business
