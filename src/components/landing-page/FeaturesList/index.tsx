import { features } from "@/Data/data";
import Image from "next/image";

const FeatureList = () => {
  return (
    <div className="container grid grid-cols-1 md:grid-cols-2 gap-6 p-6 !mt-[-300px]">
      {features.map((feature) => (
        <div
          key={feature.id}
          className="container p-6  rounded-2xl  space-x-4 border-2 border-[#F1F1F4] items-center"
        >
          <div className="w-16 h-16  relative ml-4">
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
