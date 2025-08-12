import React from "react";
import Image, { StaticImageData } from "next/image";
import { featuresSectionContent } from "@/Data/data";

interface FeatureCardProps {
  image: string;
  title: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ image, title }) => (
  <div className="bg-white w-full sm:w-[calc(50%-12px)] md:w-[calc(33.333%-16px)] lg:w-[calc(25%-18px)] xl:w-[calc(20%-20px)] rounded-lg py-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center text-center">
    <div className="mb-4">
      <Image src={image} alt={title} width={48} height={48} />
    </div>
    <h3 className="font-lato font-semibold text-[#151418] text-sm">{title}</h3>
  </div>
);

interface SmartFeaturesProps {
  featureId: number;
}

const SmartFeatures: React.FC<SmartFeaturesProps> = ({ featureId }) => {
  const content = featuresSectionContent.find(
    (item: any) => item.id === featureId,
  );

  if (!content) return null;

  const { heading, description, features } = content;

  const renderDescription = (desc: string | undefined) => {
    if (!desc || typeof desc !== "string") return null;

    if (desc.includes("**")) {
      const parts = desc.split("**");
      return (
        <div className="font-lato font-normal text-[#4D4D4D] text-base sm:text-lg leading-relaxed mx-auto">
          {parts.map((part, index) => (
            <span
              key={index}
              className={index % 2 === 1 ? "font-bold text-[#5236FF]" : ""}
            >
              {part}
            </span>
          ))}
        </div>
      );
    }

    if (desc.includes("*")) {
      const lines = desc.split("\n").filter((line) => line.trim() !== "");
      return (
        <div className="font-lato font-normal text-[#4D4D4D] text-base sm:text-lg leading-relaxed mx-auto">
          {lines.map((line, index) => {
            const trimmed = line.trim();
            if (trimmed.startsWith("*")) {
              return (
                <div
                  key={index}
                  className="flex items-start gap-2 justify-center mt-2"
                >
                  <span className="text-[#5236FF] mt-1">•</span>
                  <p className="m-0 p-0">{trimmed.replace("*", "").trim()}</p>
                </div>
              );
            } else {
              return (
                <p key={index} className="mb-2">
                  {trimmed}
                </p>
              );
            }
          })}
        </div>
      );
    }

    return (
      <p className="font-lato font-normal text-[#4D4D4D] text-base sm:text-lg leading-relaxed mx-auto">
        {description}
      </p>
    );
  };

  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="font-lato font-bold text-[#5236FF] text-2xl sm:text-3xl lg:text-4xl mb-6">
            {heading}
          </h2>
          {renderDescription(description)}
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {features && features.map(
            (
              feature: { image: StaticImageData; title: string },
              index: number,
            ) => (
              <FeatureCard
                key={index}
                image={feature.image.src}
                title={feature.title}
              />
            ),
          )}
        </div>
      </div>
    </section>
  );
};

export default SmartFeatures;
