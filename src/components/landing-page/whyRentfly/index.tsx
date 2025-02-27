import React from "react";
import Advantages from "../advantages";
import AdvantagesColum from "../advantagesColum";
import Dashboard from "../../../public/home-images/image-three.svg";
import DashboardColumone from "../../../public/home-images/cardone.svg";
import Dashboardcardtwo from "../../../public/home-images/cardtwo.svg";
import Dashboardthree from "../../../public/home-images/cardthree.svg";
import Dashboardcardfour from "../../../public/home-images/cardfour.svg";
import Dashboardcardfive from "../../../public/home-images/cardfive.svg";
import Car_up from "../../../public/home-images/Car_up.svg";
import Car_Down from "../../../public/home-images/CarDown.svg";
import Image from "next/image";

const WhyRentfly = () => {
  return (
    <div className="lg:mx-0 bg-[#F8F9FD] pb-16">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center pt-5" id="services">
          {/* <div className="animation-container">
            <div className="car-down flex justify-end -mr-8">
              <Image src={Car_Down} alt="Car_Down" />
            </div>
          </div> */}

          <div
            className="mt-2 text-4xl font-bold text-[#151418] sm:text-3xl gif-bg "
            id="features"
          >
            <span className="font-bold text-center text-4xl sm:text-5xl  lg:text-7xl text-[#010101] ">
              Why Select AutyCloud
            </span>
          </div>
          <div>
            {/* <div className="car-up ">
              <Image src={Car_up} alt="Car_up" />
            </div> */}
          </div>

          <div className="mt-2 px-2 sm:px-4">
            <p className="text-lg sm:text-base font-SFPRODISPLAYREGULAR text-[#010101] mt-3">
              Choosing AutyCloud ensures a seamless and affordable travel
              experience, tailored to your needs. Whether you,re looking for
              short-term rentals or long-term solutions, we prioritize
              flexibility, comfort, and convenience. With years of industry
              experience, AutyCloud offers reliable services, transparent
              pricing, and 24/7 customer support, ensuring you have peace of
              mind wherever you go.
            </p>
          </div>
        </div>

        <Advantages
          advantagesTitle="You are in control"
          advantagesExplaination="It encompasses past, current, and future reservations, making the process of adding a reservation, generating a quote, or indicating car unavailability incredibly convenient with just a simple click."
          advantagesImage={Dashboard}
          optionsOne="Organise your data"
          optionsTwo="Always in sync"
          optionsThree="Work with any team"
          optionsFour="Embedded analytics"
        />

        <div className="flex flex-col sm:flex-row justify-between space-y-6 sm:space-y-0 sm:space-x-6 font-SFPRODISPLAYREGULAR">
          <div className="w-full sm:w-1/2">
            <div className="bg-[#ffffff] box-bg-img rounded-3xl">
              <AdvantagesColum
                Coloumn={{
                  className: "flex-col-reverse",
                  advantagesTitle: "Enhanced Statistics",
                  advantagesExplaination:
                    "Analytics that can assist you in making informed and appropriate decisions across various aspects of your business, including reservations, car management, fine handling, and maintenance orders. These will guide your choices and actions in these specific areas, ultimately improving your decision-making process.",
                  advantagesImage: DashboardColumone,
                  optionsOne: "Organise your data",
                  optionsTwo: "Enhance custom report",
                  optionsThree: "Store your data in Cloud",
                  optionsFour: "Custom dashboard",
                }}
              />
            </div>
          </div>
          <div className="w-full sm:w-1/2 ">
            <div className="bg-[#ffffff] box-bg-img shadow-custom rounded-3xl">
              <AdvantagesColum
                Coloumn={{
                  advantagesTitle: "Seamless Rate Management",
                  advantagesExplaination:
                    "Our cutting-edge and flexible pricing system makes it incredibly simple to handle rental rates. For instance, you can easily establish and adjust rates based on timeframes, vehicle types, categories, or any other specific requirements you may have, and much more.",
                  advantagesImage: Dashboardcardtwo,
                  optionsOne: "Set your own price ",
                  optionsTwo: "Custom",
                  optionsThree: "Hourly",
                  optionsFour: "Monthly",
                }}
              />
            </div>
          </div>
        </div>

        <div className="bg-white box-bg-img rounded-3xl mt-6">
          <Advantages
            className="flex-row-reverse "
            advantagesTitle="Streamlined Fine Management"
            advantagesExplaination="You can customize the fine management cost, specify recipients (such as law enforcement agencies), upload necessary documents like driving licenses and rental agreements, and keep a comprehensive record of all sent fines. Furthermore, you have the option to generate invoices and include the fine amount in the report."
            advantagesImage={Dashboardthree}
            optionsOne="Violation tracking"
            optionsTwo="Fine management"
            optionsThree="Seamless integration"
            optionsFour="Invoices management"
          />
        </div>

        <div className="  flex flex-col sm:flex-row justify-between space-y-6 sm:space-y-0 sm:space-x-6 font-SFPRO">
          <div className=" w-full sm:w-1/2">
            <AdvantagesColum
              Coloumn={{
                advantagesTitle: "Seamless Rate Management",
                advantagesExplaination:
                  "Our cutting-edge and flexible pricing system makes it incredibly simple to handle rental rates. For instance, you can easily establish and adjust rates based on timeframes, vehicle types, categories, or any other specific requirements you may have, and much more.",
                advantagesImage: Dashboardcardfour,
                optionsOne: "Set your own price",
                optionsTwo: "Custom",
                optionsThree: "Hourly",
                optionsFour: "Monthly",
              }}
            />
          </div>
          <div className="w-full sm:w-1/2">
            <AdvantagesColum
              Coloumn={{
                className: "flex-col-reverse",
                advantagesTitle: "Maintenance Order",
                advantagesExplaination:
                  "Easily handle vehicle check-ups, repairs, and maintenance to reduce downtime and make customers happier. Keep your rental fleet in great shape and enhance your business's dependability.",
                advantagesImage: Dashboardcardfive,
                optionsOne: "Maintenance management",
                optionsTwo: "Service management",
                optionsThree: "Track expenses",
                optionsFour: "Maintenance notification",
              }}
            />
          </div>
        </div>

        <Advantages
          advantagesExplaination="APIs enable your products or services to interact with other products or services, leading to significant time and cost savings. By making your APIs accessible to partners or the public, you can achieve several benefits:"
          advantagesTitle="API Integration"
          advantagesImage={Dashboardthree}
          optionsOne="Public API"
          optionsTwo="Integrated portals"
          optionsThree="New revenue streams"
          optionsFour="Enhance the reach"
        />
      </div>
    </div>
  );
};

export default WhyRentfly;
