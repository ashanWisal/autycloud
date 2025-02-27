import React from "react";

export default function GrowingCommunity() {
  return (
    <div className="w-full sm:w-[80%] lg:w-[90%] mx-auto h-[400px] sm:h-[500px] lg:h-[600px] overflow-hidden rounded-[24px] m-6 sm:m-8 lg:m-12 flex flex-col items-center text-center px-4 py-12 bg-pink-50">
      <div className="max-w-5xl w-full">
        <h1 className="text-[28px] sm:text-[40px] lg:text-[48px] font-bold leading-tight sm:leading-[58px]">
          Our Growing Community
        </h1>
        <p className="text-[14px] sm:text-[16px] lg:text-[18px] leading-[24px] sm:leading-[28px] mt-4">
          Join thousands of satisfied customers who trust Auty Cloud for their
          car rental needs. Here’s a glimpse of our journey so far.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8 w-full">
        <div className="flex flex-col items-center">
          <p className="text-[32px] sm:text-[40px] lg:text-[48px] font-bold whitespace-nowrap">
            987K+
          </p>
          <p className="text-[14px] sm:text-[16px] lg:text-[18px] leading-[24px]">
            Total Bookings
          </p>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-[32px] sm:text-[40px] lg:text-[48px] font-bold whitespace-nowrap">
            23K+
          </p>
          <p className="text-[14px] sm:text-[16px] lg:text-[18px] leading-[24px]">
            Total Users
          </p>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-[32px] sm:text-[40px] lg:text-[48px] font-bold whitespace-nowrap">
            5K+
          </p>
          <p className="text-[14px] sm:text-[16px] lg:text-[18px] leading-[24px]">
            Registered Cars
          </p>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-[32px] sm:text-[40px] lg:text-[48px] font-bold whitespace-nowrap">
            10K+
          </p>
          <p className="text-[14px] sm:text-[16px] lg:text-[18px] leading-[24px]">
            Daily Reservations
          </p>
        </div>
      </div>
    </div>
  );
}
