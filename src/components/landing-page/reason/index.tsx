import Image from "next/image";
import React from "react";
import DashboardImageOne from "../../../public/home-images/image-one.svg";
import DashboardImagetwo from "../../../public/home-images/image-two.svg";
import ReasonCardeOne from "@/components/landing-page/reason-card-one/ReasonCardeOne";
import ReasonCardTwo from "../reason-card-two/ReasonCardTwo";

const Reason = () => {
  return (
    <div className=" bg-[#F8F9FD] py-32">
      <h1 className="text-center text-[#010101] text-7xl font-bold font-SFPRODISPLAYREGULAR">
        The Reason why RentFLY is Best <br /> for Rent Business
      </h1>
      <div className="container mt-16">
        <div className="flex justify-between my-4 !w-full">
          <div className="w-[58%] box-bg-img shadow-custom p-2 bg-white mb-0 rounded-2xl">
            <ReasonCardeOne
              heading="seamless Contract Management "
              subheading=" Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"
            />
          </div>
          <div className="w-[38%] bg-white rounded-2xl box-bg-img shadow-custom">
            <ReasonCardTwo heading="Fluent Management" />
          </div>
        </div>

        <div className="flex justify-between flex-row-reverse my-4 !w-full">
          <div className="w-[58%] bg-white bglines p-2 mb-0 rounded-2xl box-bg-img shadow-custom">
            <ReasonCardeOne
              heading="Order Management "
              subheading=" Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"
            />
          </div>
          <div className="w-[38%] bg-white rounded-2xl bglines box-bg-img shadow-custom">
            <ReasonCardTwo heading="Manage Your Reservations" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reason;
