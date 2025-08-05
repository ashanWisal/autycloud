import React from "react";

export default function GrowingCommunity() {
  return (
    <div
      className="mt-8 w-full max-w-7xl mx-auto rounded-[24px] bg-[#DBE1FF] px-4 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16 text-center font-lato"
    >
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-8">
        <h1 className="text-xl sm:text-4xl lg:text-[32px] font-bold text-[#5236FF] leading-snug">
          AutyCloud User Engagement Overview
        </h1>
        <p className="text-base sm:text-lg lg:text-[16px] text-[#4D4D4D] mt-4 leading-relaxed">
          Thousands rely on Auty Cloud to power their rental operations — see how far we’ve come.
        </p>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8 sm:gap-y-10 px-2">
        {[
          { value: "987K+", label: "Total Bookings" },
          { value: "23K+", label: "Total Users" },
          { value: "5K+", label: "Registered Cars" },
          { value: "10K+", label: "Daily Reservations" },
        ].map((stat, index) => (
          <div key={index} className="flex flex-col items-center">
            <p className="text-[32px] sm:text-[36px] lg:text-[30px] font-bold text-[#151418]">
              {stat.value}
            </p>
            <p className="text-sm sm:text-base lg:text-[14px] text-[#4D4D4D] mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
