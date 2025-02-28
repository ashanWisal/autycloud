import React from "react";

export default function GrowingCommunity() {
  return (
    <div
      className="mt-5 container w-full sm:w-[85%] lg:w-[90%] mx-auto min-h-[250px] sm:min-h-[350px] lg:min-h-[400px] overflow-hidden rounded-[24px] 
    m-4 sm:m-6 lg:m-8 flex flex-col items-center text-center px-4 py-8 sm:py-10 lg:py-12 
    bg-gradient-to-r from-[rgba(237,174,184,0.1)] to-[rgba(202,165,227,0.1)]"
    >
      <div className="max-w-5xl w-full">
        <h1 className="text-[48px] sm:text-[36px] lg:text-[42px] font-bold leading-tight sm:leading-[48px] text-[#151418]">
          Our Growing Community
        </h1>

        <p className="text-[18px] sm:text-[18px] lg:text-[20px] leading-[22px] sm:leading-[26px] mt-3 text-[#4D4D4D]">
          Join thousands of satisfied customers who trust Auty Cloud for their
          car rental needs. Here’s a glimpse of our journey so far.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-6 sm:mt-8 w-full px-2">
        {[
          { value: "987K+", label: "Total Bookings" },
          { value: "23K+", label: "Total Users" },
          { value: "5K+", label: "Registered Cars" },
          { value: "10K+", label: "Daily Reservations" },
        ].map((stat, index) => (
          <div key={index} className="flex flex-col items-center">
            <p className="text-[48px] sm:text-[36px] lg:text-[42px] font-bold text-[#151418] whitespace-nowrap">
              {stat.value}
            </p>
            <p className="text-[18px] sm:text-[16px] lg:text-[18px] leading-[20px] text-[#4D4D4D]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
