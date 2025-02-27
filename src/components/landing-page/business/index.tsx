import Image from "next/image";
import React, { ReactNode } from "react";
import { ArrowIcon, PlayIcon } from "../../../../svg";
import DashboardImage from "../../../public/home-images/Dashboard-new-img.svg";
import ButtonLink from "../button";
interface BusinessProps {
  maintext?: ReactNode;
  subtext?: string;
  buttontext: string;
  icon?: React.ComponentType<{ className?: string }>;
  isbtn?: boolean;
}

const Business: React.FC<BusinessProps> = ({
  maintext,
  subtext,
  buttontext,
  icon,
  isbtn,
}) => {
  return (
    <div className="sm:pt-20 pb-10  text-center car-animation">
      <div className=" m-auto text-[#010101] ">
        <div className="my-3 mt-5 sm:mt-5">
          <ButtonLink
            className="bg-[rgba(255,255,255,0.15)] rounded-xl backdrop-blur-3xl text-lg font-SFPRO sm:mt-32 button shadow-lg"
            buttonTitle={buttontext}
            buttonRoute={"https://app.autycloud.com/login"}
            icon={icon}
          />

          <div className="ml-11 hidden sm:flex">
            <div className="car-ltr">
              <div className="smoke"></div>
            </div>
          </div>
        </div>
        <div className="overflow-hidden">
          <div>
            <h1 className="font-bold text-4xl sm:text-5xl  lg:text-[64px] text-[#010101] !font-Roboto">
              {maintext}
            </h1>
            <div className="text-[#010101] mt-3 mx-3 lg:mx-0 font-SFPRO text-base md:text-lg sm:text-xl ">
              <p>{subtext}</p>
            </div>
            {isbtn && (
              <div className="mt-8 mb-16 font-SFPRO ">
                <ButtonLink
                  className="bg-[#5236FF] rounded-2xl text-white sm:!text-xl "
                  buttonTitle="Start Free Trial"
                  buttonRoute={"https://app.autycloud.com/login"}
                  icon={ArrowIcon}
                />
                <ButtonLink
                  className="bg-[#15192C] rounded-2xl text-white ml-4 sm:!text-xl mt-3 	"
                  buttonTitle="Get Demo"
                  buttonRoute={"https://app.autycloud.com/login"}
                  icon={PlayIcon}
                />
              </div>
            )}
          </div>
        </div>

        <div className="car-container ml-11 hidden sm:flex">
          <div className="car-rtl"></div>
        </div>
      </div>
      <div className="pb-44    ">
        <div className="image absolute flex justify-center w-full">
          <Image
            src={DashboardImage}
            width={870}
            alt="DashboardImage"
            className="shadow-white  shadow-xl slide-in "
          />
        </div>
      </div>
    </div>
  );
};

export default Business;
