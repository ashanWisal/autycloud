import React from "react";
import AutycloudListCard from "./Select-Autycloud-List";

export default function WhySelectAutyCloud() {
  return (
    <div className="w-full flex flex-col items-center text-center px-4 md:px-8 lg:px-12 py-10">
      <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl leading-tight text-[#151418] max-w-4xl">
        Why Select AutyCloud
      </h1>
      <p className="text-base md:text-lg lg:text-xl leading-relaxed text-[#4D4D4D] max-w-full md:max-w-3xl lg:max-w-[70%] mt-4">
        {
          "Choosing AutyCloud ensures a seamless and affordable travel experience, tailored to your needs. Whether you're looking for short-term rentals or long-term solutions, we prioritize flexibility, comfort, and convenience. With years of industry experience, AutyCloud offers reliable services, transparent pricing, and 24/7 customer support, ensuring you have peace of mind wherever you go."
        }
      </p>

      <div className="w-full mt-8 flex justify-center">
        <AutycloudListCard />
      </div>
    </div>
  );
}
