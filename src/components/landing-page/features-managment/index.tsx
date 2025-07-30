import React from "react";
import Image from "next/image";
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
  const { heading, description, image } = managementData;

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
          <h2 className="font-lato font-bold text-[24px] leading-[120%] text-[#5236FF] capitalize mb-6">
            {heading}
          </h2>
          {renderDescription(description)}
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
