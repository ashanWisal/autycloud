import React, { ReactNode } from "react";
import Image from "next/image";
import DashboardImage from "../../../public/home-images/Dashboard-new-img.svg";
import { ArrowIcon, PlayIcon } from "../../../../svg";
import ButtonLink from "../button";
// import Car from "../../../public/home-images/Car.svg";
// import CarDown from "../../../public/home-images/CarDown.svg";
// import Car_up from "../../../public/home-images/Car_up.svg";
// import Car_LTR from "../../../public/home-images/Car-LTR.svg";
// import Car_RTL from "../../../public/home-images/Car-RTL.svg";
// import Car_RTL_flame from "../../../public/home-images/Car-RTL-flame.svg";
// import Car_ltr_flame from "../../../public/home-images/Car_ltr_flame.svg";
// import Car_bt_flame from "../../../public/home-images/Car_bt_flame.svg";
// import Car_tb_Flame from "../../../public/home-images/Car_tb_Flame.svg";
// import { Node } from "postcss";


interface BusinessProps {
  maintext?: ReactNode;
  subtext?: string;
  buttontext: string;
  icon?: React.ComponentType<{ className?: string }>;
  isbtn?: boolean
}

const Business: React.FC<BusinessProps> = ({ maintext, subtext,buttontext,icon, isbtn }) => {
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
              {/* <Image
                src={Car_ltr_flame}
                width={250}
                alt="Car"
                className="mr-56"
              /> */}
              <div className="smoke"></div>
            </div>
          </div>
        </div>
        <div className="overflow-hidden">
          {/* <div className=" car-animation2 ml-24 hidden sm:flex">
            <Image src={Car_bt_flame} width={30} alt="Car" className="mr-20" />
          </div>
          <div className="  justify-end car-animation-rbtp ml-24 hidden sm:flex">
            <Image src={Car_bt_flame} width={30} alt="Car" className="mr-20" />
          </div> */}
          <div>
            <h1 className="font-bold text-4xl sm:text-5xl  lg:text-[64px] text-[#010101] !font-Roboto">
              {maintext}
            </h1>
            <div className="text-[#010101] mt-3 mx-3 lg:mx-0 font-SFPRO text-base md:text-lg sm:text-xl ">
              <p>{subtext}</p>
            </div>
            {isbtn && 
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
         }
            </div>
          {/* <div className=" car-animation1  hidden sm:flex">
            <Image src={Car_tb_Flame} width={30} alt="CAr" className="ml-11" />
          </div>
          <div className="justify-end car-animation11 mr-9 hidden sm:flex">
            <Image src={Car_tb_Flame} width={30} alt="CAr" className="ml-9" />
          </div> */}
        </div>

        {/* car right to left side with transaparent border */}

        <div className="car-container ml-11 hidden sm:flex">
          <div className="car-rtl">
            {/* <Image
              src={Car_RTL_flame}
              width={300}
              alt="Car"
              className="mr-56"
            /> */}
          </div>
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