import Image from "next/image";
import React from "react";
import DashboardImageOne from "../../../public/home-images/image-one.svg";
import DashboardImagetwo from "../../../public/home-images/image-two.svg";
import ReasonCardeOne from "@/components/landing-page/reason-card-one/ReasonCardeOne";
import ReasonCardTwo from "../reason-card-two/ReasonCardTwo";

const Reason = () => {
  return (
    <div className="bg-[#F8F9FD] sm:py-32 " id="whyautycloud">
      <h1 className="font-bold text-center text-4xl sm:text-5xl  lg:text-7xl text-[#010101]">
        The Reason why AutyCloud is Best <br /> for Rent Business
      </h1>
      <div className="container mx-auto mt-16">
        <div className="flex flex-wrap gap-6 my-4 w-full">
          <div className="w-full lg:w-[58%] box-bg-img shadow-custom p-2 bg-white mb-0 rounded-2xl">
            <ReasonCardeOne
              heading="Seamless Contract Management "
              subheading="We streamline contract management to ensure smooth handling, from creation to execution, with full transparency and control."
            />
          </div>
          <div className="w-full lg:w-[38%] bg-white rounded-2xl box-bg-img shadow-custom">
            <ReasonCardTwo heading="Fluent Management" />
          </div>
        </div>

        {/* <div className="flex gap-6 flex-row-reverse my-4 w-full">
        <div className="w-full lg:w-[58%] bg-white bglines p-4 mb-0 rounded-2xl box-bg-img shadow-custom">
          <ReasonCardeOne
            heading="Order Management "
            subheading="Our system simplifies order processing, providing real-time updates to ensure every order is fulfilled quickly and accurately."
          />
        </div>
        <div className="w-full lg:w-[38%] bg-white rounded-2xl bglines box-bg-img shadow-custom">
          <ReasonCardTwo heading="Manage Your Reservations" />
        </div>
      </div> */}

        <div className="flex flex-wrap gap-6  w-full ">
        
          <div className="w-full lg:w-[38%] bg-white rounded-2xl box-bg-img shadow-custom">
            <ReasonCardTwo heading="Manage Your Reservations" />
          </div>
          <div className="w-full lg:w-[58%] box-bg-img shadow-custom p-2 bg-white mb-0 rounded-2xl">
            <ReasonCardeOne
              heading="Order Management "
              subheading="We ensure smooth and efficient management, streamlining processes for optimal productivity and control."
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reason;
