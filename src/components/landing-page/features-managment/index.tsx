import React from "react";
import Image from "next/image";
import Link from "next/link";
import { featuresManagementDataArray } from "@/Data/data";

interface FeaturesManagementProps {
  managementId?: number;
}

const FeaturesManagement: React.FC<FeaturesManagementProps> = ({
  managementId = 1,
}) => {
  const managementData =
    featuresManagementDataArray.find((item) => item.id === managementId) ||
    featuresManagementDataArray[0];
  const { heading, description, image, buttonText, buttonRoute } = managementData;

  const renderDescription = (desc: string) => {
    const lines = desc
      .trim()
      .split("\n")
      .filter((line) => line.trim() !== "");
    return (
      <div className="text-[16px] font-lato font-normal text-[#4D4D4D] leading-[150%] space-y-3">
        {lines.map((line, idx) => {
          const trimmed = line.trim();
          if (trimmed.startsWith("*")) {
            return (
              <div key={idx} className="flex items-start gap-2">
                <span className="text-[#4D4D4D] mt-1">•</span>
                <p className="m-0 p-0">{trimmed.replace("*", "").trim()}</p>
              </div>
            );
          } else {
            return <p key={idx}>{trimmed}</p>;
          }
        })}
      </div>
    );
  };

  return (
    <section className="py-16 px-4 bg-white">
      <div className="container mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div>
          <h2 className="font-lato font-bold text-[20px] lg:text-[24px] leading-[120%] text-[#5236FF] capitalize mb-6">
            {heading}
          </h2>
          {renderDescription(description)}

          {buttonText && buttonRoute && (
            <div className="mt-5">
              <Link href={buttonRoute} passHref target="_blank" rel="noopener noreferrer">
                <button className="w-[130px] sm:w-[140px] md:w-[150px] h-[40px] sm:h-[44px] md:h-[48px] rounded-[10px] bg-[#5236FF] border border-[#5236FF] text-[#ffffff] font-lato font-normal text-[13px] sm:text-[14px] md:text-[15px] leading-[18px] sm:leading-[20px] md:leading-[22px] text-center transition duration-300 hover:bg-[#f4f2ff] focus:outline-none">
                  {buttonText}
                </button>
              </Link>
            </div>
          )}
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <Image
            src={image}
            alt="Features Management"
            width={500}
            height={400}
            className="rounded-lg object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default FeaturesManagement;
