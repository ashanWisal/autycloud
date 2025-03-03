"use client";
import { features } from "@/Data/data";
import Image from "next/image";
import { useEffect, useState } from "react";

const FeatureList = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return isMobile ? (

    <div className="container mx-auto px-6 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => (
          <div
            key={feature.id}
            className="p-6 rounded-2xl border-2 border-[#F1F1F4] flex flex-col sm:flex-row items-center space-x-4"
          >
            <div className="w-16 h-16 relative flex-shrink-0">
              <Image
                src={feature.img}
                alt={feature.title}
                layout="fill"
                objectFit="contain"
                className="w-full h-full"
              />
            </div>
            <div className="text-center sm:text-left">
              <h3 className="font-lato my-3 font-bold text-[24px] leading-[28.8px] tracking-normal text-[#151418]">
                {feature.title}
              </h3>
              <p className="font-lato font-normal text-[18px] leading-[24px] tracking-normal text-[#4D4D4D] mt-2">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  ) : (

    <div className="container grid grid-cols-1 md:grid-cols-2 gap-6 p-6 !mt-[-300px]">
      {features.map((feature) => (
        <div
          key={feature.id}
          className="container p-6 rounded-2xl space-x-4 border-2 border-[#F1F1F4] items-center"
        >
          <div className="w-16 h-16 relative ml-4">
            <Image
              src={feature.img}
              alt={feature.title}
              layout="fill"
              objectFit="contain"
              className="w-full h-full"
            />
          </div>
          <div>
            <h3 className="font-lato my-3 font-bold text-[24px] leading-[28.8px] tracking-normal text-[#151418]">
              {feature.title}
            </h3>
            <p className="font-lato font-normal text-[18px] leading-[24px] tracking-normal text-[#4D4D4D] mt-2">
              {feature.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeatureList;
