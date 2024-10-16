import Image from 'next/image'
import React from 'react';
import DashboardImageOne from "../../../public/home-images/image-one.svg";
import DashboardImagetwo from "../../../public/home-images/image-two.svg";

const Reason = () => {
  return (
    <div className=" bg-[#F8F9FD] py-32">
          <h1 className="text-center text-[#010101] text-7xl font-bold">
            The Reason why RentFLY is Best <br /> for Rent Business
          </h1>
          <div className="container mt-16">
            <div className="flex justify-between my-4">
              <div className="w-[58%]">
                <Image
                  src={DashboardImageOne}
                  width={800}
                  alt="DashboardImage"
                  className="shadow-white border-[1px] border-[#b5b6bb42] shadow-xl rounded-xl h-[500px]"
                />
              </div>
              <div className="w-[38%]">
                <Image
                  src={DashboardImagetwo}
                  width={800}
                  alt="DashboardImage"
                  className="shadow-white border-[1px] border-[#b5b6bb42] shadow-xl rounded-xl h-[500px]"
                />
              </div>
            </div>
            <div className="flex justify-between my-4">
              <div className="w-[38%]">
                <Image
                  src={DashboardImagetwo}
                  width={800}
                  alt="DashboardImage"
                  className="shadow-white border-[1px] border-[#b5b6bb42] shadow-xl rounded-xl h-[500px]"
                />
              </div>
              <div className="w-[58%]">
                <Image
                  src={DashboardImageOne}
                  width={800}
                  alt="DashboardImage"
                  className="shadow-white border-[1px] border-[#b5b6bb42] shadow-xl rounded-xl h-[500px]"
                />
              </div>
            </div>
          </div>
        </div>
  )
}

export default Reason
