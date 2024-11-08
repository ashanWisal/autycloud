import React from "react";
import Image from "next/image";
import DashboardImage from "../../../public/home-images/dashboard-img-1.svg";
import { ArrowIcon, PlayIcon } from "../../../../svg";
import ButtonLink from "../button";
import Car from "../../../public/home-images/Car.svg";
import CarDown from "../../../public/home-images/CarDown.svg";
import Car_up from "../../../public/home-images/Car_up.svg";
import Car_LTR from "../../../public/home-images/Car-LTR.svg";
import Car_RTL from "../../../public/home-images/Car-RTL.svg";
import Car_RTL_flame from "../../../public/home-images/Car-RTL-flame.svg";
import Car_ltr_flame from "../../../public/home-images/Car_ltr_flame.svg";
import Car_bt_flame from "../../../public/home-images/Car_bt_flame.svg";
import Car_tb_Flame from "../../../public/home-images/Car_tb_Flame.svg";
const Business = () => {
  return (
    <div className="sm:pt-5 pb-5  text-center car-animation">
      <div className=" m-auto text-[#010101] ">
        <div className="my-3 mt-5 sm:mt-5  ">
          <ButtonLink
            className="bg-[rgba(255,255,255,0.15)] rounded-xl backdrop-blur-3xl text-lg font-SFPRO sm:mt-20 button "
            buttonTitle="The Best CRM System is Out Now! "
            buttonRoute={"https://app.autoupscale.com/signup"}
          />

          {/* car from left to right side with transparent border */}

          <div className="car-container  ml-11 hidden sm:flex">
            <div className="car-ltr">
              <Image
                src={Car_ltr_flame}
                width={250}
                alt="Car"
                className="mr-56"
              />
              <div className="smoke"></div>
            </div>
          </div>
        </div>
        <div className="overflow-hidden">
          <div className=" car-animation2 ml-24 hidden sm:flex">
            <Image src={Car_bt_flame} width={30} alt="Car" className="mr-20" />
          </div>
          <div className="  justify-end car-animation-rbtp ml-24 hidden sm:flex">
            <Image src={Car_bt_flame} width={30} alt="Car" className="mr-20" />
          </div>
          <div>
            <h1 className="font-bold text-4xl sm:text-5xl  lg:text-7xl text-[#010101] !font-Roboto">
              Drive Your Business <br className="hidden sm:inline" /> Forward
              with Seamless Car <br className="hidden sm:inline" /> Rental
              Management!
            </h1>
            <div className="text-[#010101] mt-2 mx-3 lg:mx-0 font-SFPRO text-base md:text-lg sm:text-xl ">
              Streamline your car rental operations with ease. Our solution
              ensures efficient management, saving you time and enhancing{" "}
              <br className="hidden md:block" />
              your business growth. Experience hassle-free service and focus on
              what truly matters—growing your business!
            </div>
            <div className="mt-8 mb-16 font-SFPRO ">
              <ButtonLink
                className="bg-[#5236FF] rounded-2xl text-white sm:!text-xl "
                buttonTitle="Start Free Trial"
                buttonRoute={"https://app.autoupscale.com/signup"}
                icon={ArrowIcon}
              />
              <ButtonLink
                className="bg-[#15192C] rounded-2xl text-white ml-4 sm:!text-xl mt-3 	"
                buttonTitle="Get Demo"
                buttonRoute={"https://app.autoupscale.com/signup"}
                icon={PlayIcon}
              />
            </div>
          </div>
          <div className=" car-animation1  hidden sm:flex">
            <Image src={Car_tb_Flame} width={30} alt="CAr" className="ml-11" />
          </div>
          <div className="justify-end car-animation11 mr-9 hidden sm:flex">
            <Image src={Car_tb_Flame} width={30} alt="CAr" className="ml-9" />
          </div>
        </div>

        {/* car right to left side with transaparent border */}

        <div className="car-container ml-11 hidden sm:flex">
          <div className="car-rtl">
            <Image
              src={Car_RTL_flame}
              width={300}
              alt="Car"
              className="mr-56"
            />
          </div>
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
  );
};

export default Business;
